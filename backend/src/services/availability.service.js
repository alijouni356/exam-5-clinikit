const { pool } = require("../config/db");
const { env } = require("../config/env");

function pad(n) { return String(n).padStart(2, "0"); }

function addMinutes(hhmm, mins) {
  const [h, m] = hhmm.split(":").map(Number);
  const total = h * 60 + m + mins;
  return `${pad(Math.floor(total / 60))}:${pad(total % 60)}`;
}

function generateSlots(date, startHHMM, endHHMM, slotMinutes) {
  const slots = [];
  let t = startHHMM;
  while (addMinutes(t, slotMinutes) <= endHHMM) {
    const start = `${date} ${t}:00`;
    const end = `${date} ${addMinutes(t, slotMinutes)}:00`;
    slots.push({ startTime: start, endTime: end });
    t = addMinutes(t, slotMinutes);
  }
  return slots;
}

function overlaps(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && aEnd > bStart;
}

exports.getAvailability = async ({ doctorId, date, slotMinutes }) => {
  const slot = slotMinutes ?? env.defaultSlotMinutes;

  const conn = await pool.getConnection();
  try {
    const [booked] = await conn.query(
      `SELECT start_time AS startTime, end_time AS endTime
       FROM appointments
       WHERE doctor_id = ?
         AND status = 'BOOKED'
         AND DATE(start_time) = ?
       ORDER BY start_time`,
      [doctorId, date]
    );

    const all = generateSlots(date, env.workingHoursStart, env.workingHoursEnd, slot);

    const available = all.filter((s) => {
      return !booked.some((b) => overlaps(s.startTime, s.endTime, b.startTime, b.endTime));
    });

    return {
      doctorId,
      date,
      slotMinutes: slot,
      slots: available
    };
  } finally {
    conn.release();
  }
};
