exports.findOverlap = async (conn, { doctorId, startTime, endTime }) => {
  const [rows] = await conn.query(
    `SELECT id
     FROM appointments
     WHERE doctor_id = ?
       AND status = 'BOOKED'
       AND start_time < ?
       AND end_time > ?
     LIMIT 1`,
    [doctorId, endTime, startTime]
  );
  return rows[0] || null;
};

exports.create = async (conn, { doctorId, patientId, startTime, endTime, reason }) => {
  const [r] = await conn.query(
    `INSERT INTO appointments (doctor_id, patient_id, start_time, end_time, status, reason)
     VALUES (?, ?, ?, ?, 'BOOKED', ?)`,
    [doctorId, patientId, startTime, endTime, reason ?? null]
  );
  const [rows] = await conn.query("SELECT * FROM appointments WHERE id = ?", [r.insertId]);
  return rows[0];
};

exports.cancel = async (conn, id) => {
  await conn.query(
    "UPDATE appointments SET status = 'CANCELLED' WHERE id = ? AND status = 'BOOKED'",
    [id]
  );
  const [rows] = await conn.query("SELECT * FROM appointments WHERE id = ?", [id]);
  return rows[0] || null;
};

exports.list = async (conn, { doctorId, date }) => {
  let sql = `
    SELECT a.*, d.name AS doctor_name, p.name AS patient_name
    FROM appointments a
    JOIN doctors d ON d.id = a.doctor_id
    JOIN patients p ON p.id = a.patient_id
    WHERE 1=1
  `;
  const params = [];

  if (doctorId) { sql += " AND a.doctor_id = ?"; params.push(doctorId); }
  if (date) { sql += " AND DATE(a.start_time) = ?"; params.push(date); }

  sql += " ORDER BY a.start_time ASC";
  const [rows] = await conn.query(sql, params);
  return rows;
};
