"use client";

import { useEffect, useState } from "react";
import { apiGet, apiPost } from "@/src/services/api";

export default function AppointmentsPage() {
  const [rows, setRows] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load() {
    setError("");
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (doctorId) qs.set("doctorId", doctorId);
      if (date) qs.set("date", date);
      const data = await apiGet(`/appointments?${qs.toString()}`);
      setRows(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function cancel(id) {
    if (!confirm("Cancel this appointment?")) return;
    try {
      await apiPost(`/appointments/${id}/cancel`, {});
      await load();
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <main>
      <h1 style={{ margin: "8px 0 6px" }}>Appointments</h1>

      {error && (
        <div style={{ background: "#ffe6e6", padding: 12, borderRadius: 10, color: "#7a0000" }}>
          {error}
        </div>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 12,
          alignItems: "end",
          padding: 12,
          border: "1px solid #eee",
          borderRadius: 12,
          marginTop: 14
        }}
      >
        <div>
          <label>Doctor ID</label>
          <br />
          <input value={doctorId} onChange={(e) => setDoctorId(e.target.value)} style={{ padding: 8, width: 120 }} />
        </div>

        <div>
          <label>Date</label>
          <br />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ padding: 8 }} />
        </div>

        <button
          onClick={load}
          disabled={loading}
          style={{
            padding: "9px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            background: loading ? "#f2f2f2" : "#111",
            color: loading ? "#444" : "white",
            cursor: loading ? "not-allowed" : "pointer"
          }}
        >
          {loading ? "Loading..." : "Filter"}
        </button>
      </div>

      <div style={{ marginTop: 16 }}>
        {loading ? (
          <p>Loading…</p>
        ) : rows.length === 0 ? (
          <p style={{ color: "#666" }}>No appointments found.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table width="100%" cellPadding="10" style={{ borderCollapse: "collapse", minWidth: 900 }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #eee" }}>
                  <th>Time</th>
                  <th>Doctor</th>
                  <th>Patient</th>
                  <th>Status</th>
                  <th>Reason</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.id} style={{ borderTop: "1px solid #f1f1f1" }}>
                    <td>
                      {String(r.start_time).slice(0, 10)}{" "}
                      {String(r.start_time).slice(11, 16)} - {String(r.end_time).slice(11, 16)}
                    </td>
                    <td>{r.doctor_name}</td>
                    <td>{r.patient_name}</td>
                    <td>{r.status}</td>
                    <td>{r.reason || "-"}</td>
                    <td>
                      {r.status === "BOOKED" && (
                        <button
                          onClick={() => cancel(r.id)}
                          style={{ padding: "7px 10px", borderRadius: 10, border: "1px solid #ddd" }}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}