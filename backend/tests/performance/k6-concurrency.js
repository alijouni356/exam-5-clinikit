import http from "k6/http";
import { check } from "k6";

export const options = { vus: 20, iterations: 20 };

export default function () {
  const url = "http://localhost:3000/appointments";
  const payload = JSON.stringify({
    doctorId: 3,
    patientId: 2,
    startTime: "2026-01-29 12:00:00",
    endTime: "2026-01-29 12:30:00",
    reason: "k6"
  });

  const res = http.post(url, payload, { headers: { "Content-Type": "application/json" } });
  check(res, { "status is 201 or 409": (r) => r.status === 201 || r.status === 409 });
}
