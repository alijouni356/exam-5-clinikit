const { pool } = require("../config/db");

exports.create = async ({ name, specialty }) => {
  const [r] = await pool.query(
    "INSERT INTO doctors (name, specialty) VALUES (?, ?)",
    [name, specialty ?? null]
  );
  const [rows] = await pool.query("SELECT * FROM doctors WHERE id = ?", [r.insertId]);
  return rows[0];
};

exports.list = async () => {
  const [rows] = await pool.query("SELECT * FROM doctors ORDER BY id DESC");
  return rows;
};
