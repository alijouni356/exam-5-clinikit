const request = require("supertest");
const { app } = require("../../src/app");
const { pool } = require("../../src/config/db");

describe("concurrency booking", () => {
  afterAll(async () => {
    await pool.end();
  });

  test("20 concurrent bookings for same slot -> only 1 succeeds", async () => {
    const payload = {
      doctorId: 2,
      patientId: 1,
      startTime: "2026-01-28 10:00:00",
      endTime: "2026-01-28 10:30:00",
      reason: "test"
    };

    const attempts = Array.from({ length: 20 }, () =>
      request(app).post("/appointments").send(payload)
    );

    const results = await Promise.all(attempts);
    const ok = results.filter(r => r.status === 201);
    const conflict = results.filter(r => r.status === 409);

    expect(ok.length).toBe(1);
    expect(conflict.length).toBe(19);
  });
});
