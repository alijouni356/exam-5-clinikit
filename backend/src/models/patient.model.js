const { pool } = require("../config/db");

exports.create = async ({ name, phone, email }) => {
  const [r] = await pool.query(
    "INSERT INTO patients (name, phone, email) VALUES (?, ?, ?)",
    [name, phone ?? null, email ?? null]
  );
  const [rows] = await pool.query("SELECT * FROM patients WHERE id = ?", [r.insertId]);
  return rows[0];
};

exports.list = async () => {
  const [rows] = await pool.query("SELECT * FROM patients ORDER BY id DESC");
  return rows;
};
