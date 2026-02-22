export const metadata = {
  title: "Clinic Appointments",
  description: "Appointment booking system"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "system-ui, Arial" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: 20 }}>
          <header style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
            <a href="/" style={{ fontWeight: 800, textDecoration: "none", color: "#111" }}>
              Clinic Booking
            </a>
            <nav style={{ display: "flex", gap: 12 }}>
              <a href="/" style={{ textDecoration: "none" }}>Availability</a>
              <a href="/appointments" style={{ textDecoration: "none" }}>Appointments</a>
            </nav>
          </header>

          {children}
        </div>
      </body>
    </html>
  );
}