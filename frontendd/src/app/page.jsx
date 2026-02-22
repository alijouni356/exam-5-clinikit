"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/src/services/api";
import SlotGrid from "@/src/components/SlotGrid";

export default function HomePage() {
  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("2026-01-25");

  const [slots, setSlots] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoadingDoctors(true);
        const d = await apiGet("/doctors");
        setDoctors(d);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoadingDoctors(false);
      }
    })();
  }, []);

  async function loadSlots() {
    if (!doctorId) return;
    setError("");
    setLoadingSlots(true);
    setSlots([]);
    try {
      const res = await apiGet(`/availability?doctorId=${doctorId}&date=${date}&slotMinutes=30`);
      setSlots(res.slots || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingSlots(false);
    }
  }

  return (
    <main>
      <h1 style={{ margin: "8px 0 6px" }}>Doctors & Availability</h1>
      <p style={{ marginTop: 0, color: "#555" }}>
        Pick a doctor and date, then select a slot to book.
      </p>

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
          <label>Doctor</label>
          <br />
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            disabled={loadingDoctors}
            style={{ padding: 8, minWidth: 280 }}
          >
            <option value="">Select...</option>
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name} ({d.specialty || "General"})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Date</label>
          <br />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            style={{ padding: 8 }}
          />
        </div>

        <button
          onClick={loadSlots}
          disabled={!doctorId || loadingSlots}
          style={{
            padding: "9px 14px",
            borderRadius: 10,
            border: "1px solid #ddd",
            background: loadingSlots ? "#f2f2f2" : "#111",
            color: loadingSlots ? "#444" : "white",
            cursor: loadingSlots ? "not-allowed" : "pointer"
          }}
        >
          {loadingSlots ? "Loading..." : "View Slots"}
        </button>
      </div>

      <div style={{ marginTop: 18 }}>
        {loadingSlots ? (
          <p>Loading slots…</p>
        ) : doctorId && slots.length === 0 ? (
          <p style={{ color: "#666" }}>No slots available.</p>
        ) : (
          <SlotGrid doctorId={doctorId} date={date} slots={slots} />
        )}
      </div>
    </main>
  );
}