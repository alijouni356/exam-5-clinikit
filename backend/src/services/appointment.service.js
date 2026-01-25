const { pool } = require("../config/db");
const { env } = require("../config/env");
const appointmentModel = require("../models/appointment.model");

function lockKey(doctorId, date) {
  return `doctor:${doctorId}:date:${date}`;
}

function parseDatePart(datetimeStr) {
  // expects "YYYY-MM-DD HH:MM:SS"
  return datetimeStr.slice(0, 10);
}

function timePart(datetimeStr) {
  return datetimeStr.slice(11, 16); // "HH:MM"
}

function assertBusinessRules({ startTime, endTime }) {
  if (startTime >= endTime) {
    const e = new Error("start_time must be before end_time");
    e.status = 400; e.code = "INVALID_TIME_RANGE";
    throw e;
  }
  const startDate = startTime.slice(0, 10);
  const endDate = endTime.slice(0, 10);
  if (startDate !== endDate) {
    const e = new Error("Appointments must be within a single day");
    e.status = 400; e.code = "MULTI_DAY_NOT_ALLOWED";
    throw e;
  }

  const startHHMM = timePart(startTime);
  const endHHMM = timePart(endTime);
  if (startHHMM < env.workingHoursStart || endHHMM > env.workingHoursEnd) {
    const e = new Error(`Appointments must be within working hours ${env.workingHoursStart}-${env.workingHoursEnd}`);
    e.status = 400; e.code = "OUTSIDE_WORKING_HOURS";
    throw e;
  }
}

exports.book = async ({ doctorId, patientId, startTime, endTime, reason }) => {
  assertBusinessRules({ startTime, endTime });

  const conn = await pool.getConnection();
  const date = parseDatePart(startTime);

  try {
    await conn.beginTransaction();

    // Named lock -> serializes booking attempts per doctor/day
    const [lockRows] = await conn.query("SELECT GET_LOCK(?, 5) AS gotLock", [lockKey(doctorId, date)]);
    if (!lockRows[0]?.gotLock) {
      const e = new Error("Booking system busy, please retry");
      e.status = 503; e.code = "LOCK_TIMEOUT";
      throw e;
    }

    const overlap = await appointmentModel.findOverlap(conn, { doctorId, startTime, endTime });
    if (overlap) {
      const e = new Error("Time slot unavailable");
      e.status = 409; e.code = "SLOT_UNAVAILABLE";
      throw e;
    }

    const created = await appointmentModel.create(conn, { doctorId, patientId, startTime, endTime, reason });

    await conn.commit();
    await conn.query("SELECT RELEASE_LOCK(?)", [lockKey(doctorId, date)]);

    return created;
  } catch (e) {
    try { await conn.rollback(); } catch {}
    try { await conn.query("SELECT RELEASE_LOCK(?)", [lockKey(doctorId, date)]); } catch {}
    throw e;
  } finally {
    conn.release();
  }
};

exports.cancel = async (id) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const row = await appointmentModel.cancel(conn, id);
    await conn.commit();
    if (!row) {
      const e = new Error("Appointment not found");
      e.status = 404; e.code = "NOT_FOUND";
      throw e;
    }
    return row;
  } catch (e) {
    try { await conn.rollback(); } catch {}
    throw e;
  } finally {
    conn.release();
  }
};

exports.list = async ({ doctorId, date }) => {
  const conn = await pool.getConnection();
  try {
    return await appointmentModel.list(conn, { doctorId, date });
  } finally {
    conn.release();
  }
};
