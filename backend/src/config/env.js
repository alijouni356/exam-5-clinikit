function must(name, fallback) {
  const v = process.env[name] ?? fallback;
  if (v === undefined) throw new Error(`Missing env: ${name}`);
  return v;
}

exports.env = {
  port: Number(must("PORT", 3000)),
  db: {
    host: must("DB_HOST"),
    port: Number(must("DB_PORT", 3306)),
    user: must("DB_USER"),
    password: must("DB_PASSWORD"),
    database: must("DB_NAME")
  },
  workingHoursStart: must("WORKING_HOURS_START", "09:00"),
  workingHoursEnd: must("WORKING_HOURS_END", "17:00"),
  defaultSlotMinutes: Number(must("DEFAULT_SLOT_MINUTES", 30)),
  logLevel: must("LOG_LEVEL", "info")
};
