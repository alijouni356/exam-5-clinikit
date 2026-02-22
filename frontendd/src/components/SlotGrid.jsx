export default function SlotGrid({ doctorId, date, slots }) {
  if (!doctorId || slots.length === 0) return null;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: 12
      }}
    >
      {slots.map((s) => {
        const href =
          `/book?doctorId=${doctorId}&date=${encodeURIComponent(date)}` +
          `&startTime=${encodeURIComponent(s.startTime)}&endTime=${encodeURIComponent(s.endTime)}`;

        return (
          <a
            key={s.startTime}
            href={href}
            style={{
              textDecoration: "none",
              border: "1px solid #eee",
              padding: 12,
              borderRadius: 12,
              color: "#111"
            }}
          >
            <div style={{ fontWeight: 800 }}>
              {s.startTime.slice(11, 16)} - {s.endTime.slice(11, 16)}
            </div>
            <div style={{ color: "#666", fontSize: 13 }}>{date}</div>
          </a>
        );
      })}
    </div>
  );
}