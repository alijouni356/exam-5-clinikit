"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiGet, apiPost } from "@/src/services/api";

export default function BookPage() {
  const sp = useSearchParams();

  const doctorId = Number(sp.get("doctorId"));
  const date = sp.get("date");
  const startTime = sp.get("startTime");
  const endTime = sp.get("endTime");

  const valid = useMemo(() => doctorId && date && startTime && endTime, [doctorId, date, startTime, endTime]);

  const [patients, setPatients] = useState([]);
  const [patientId, setPatientId] = useState("");
  const [reason, setReason] = useState("");

  const [loadingPatients, setLoadingPatients] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoadingPatients(true);
        const p = await apiGet("/patients");
        setPatients(p);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingPatients(false);
      }
    })();
  }, []);

  async function submit() {
    setError("");
    setMsg("");
    setSubmitting(true);
    try {
      await apiPost("/appointments", {
        doctorId,
        patientId: Number(patientId),
        startTime,
        endTime,
        reason: reason || null
      });
      setMsg("Booked successfully!");
    } catch (e) {
      setError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (!valid) {
    return (
      <main>
        <h1>Book Appointment</h1>
        <p style={{ color: "#666" }}>
          Missing booking details. Go back to the availability page and pick a slot.
        </p>
        <a href="/" style={{ textDecoration: "none" }}>← Back</a>
      </main>
    );
  }

  return (
    <main>
      <h1 style={{ margin: "8px 0 6px" }}>Book Appointment</h1>

      <div style={{ padding: 12, border: "1px solid #eee", borderRadius: 12 }}>
        <p style={{ margin: 0 }}><strong>Date:</strong> {date}</p>
        <p style={{ margin: 0 }}>
          <strong>Slot:</strong> {startTime?.slice(11, 16)} - {endTime?.slice(11, 16)}
        </p>
      </div>

      {error && (
        <div style={{ marginTop: 14, background: "#ffe6e6", padding: 12, borderRadius: 10, color: "#7a0000" }}>
          {error}
        </div>
      )}
      {msg && (
        <div style={{ marginTop: 14, background: "#e7ffea", padding: 12, borderRadius: 10, color: "#0d5a16" }}>
          {msg}
        </div>
      )}

      <div style={{ marginTop: 14, padding: 12, border: "1px solid #eee", borderRadius: 12 }}>
        <div>
          <label>Patient</label>
          <br />
          <select
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            disabled={loadingPatients}
            style={{ padding: 8, minWidth: 280 }}
          >
            <option value="">Select...</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>

        <div style={{ marginTop: 12 }}>
          <label>Reason (optional)</label>
          <br />
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            style={{ padding: 8, width: "100%", maxWidth: 520 }}
            placeholder="e.g., follow-up"
          />
        </div>

        <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
          <button
            onClick={submit}
            disabled={!patientId || submitting}
            style={{
              padding: "9px 14px",
              borderRadius: 10,
              border: "1px solid #ddd",
              background: (!patientId || submitting) ? "#f2f2f2" : "#111",
              color: (!patientId || submitting) ? "#444" : "white",
              cursor: (!patientId || submitting) ? "not-allowed" : "pointer"
            }}
          >
            {submitting ? "Booking..." : "Confirm Booking"}
          </button>

          <a href="/" style={{ alignSelf: "center", textDecoration: "none" }}>← Back</a>
        </div>
      </div>
    </main>
  );
}