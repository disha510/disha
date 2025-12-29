export default function Bio() {
  const statCards = [
    { label: "Wins", value: "8", emoji: "🏆" },
    { label: "Podiums", value: "50", emoji: "🥈" },
    { label: "Pole Positions", value: "27", emoji: "⚡" },
    { label: "Career Points", value: "1672", emoji: "📊" },
  ];

    const statsTable = [
    ["Team", "Ferrari"],
    ["Nationality", "Monégasque 🇲🇨"],
    ["Car Number", "16"],
    ["Races Entered", "173 (171 starts)"],
    ["Wins", "8 🏆"],
    ["Podiums", "50 🥈"],
    ["Pole Positions", "27 ⚡"],
    ["Career Points", "1672"],
    ["Best Championship Finish", "2nd (2022)"],
  ];
  return (
    <section
      id="bio"
      style={{
        minHeight: "100vh",
        background: "black",
        color: "white",
        padding: "120px 8vw",
      }}
    >
      {/* ================= TITLE ================= */}
      <h2
        style={{
          fontSize: "3.2rem",
          letterSpacing: "0.15em",
          marginBottom: "18px",
          color: "#ff2800",
          textShadow: "0 0 20px rgba(255,40,0,0.7)",
        }}
      >
        🇲🇨 CHARLES LECLERC
      </h2>

      {/* ================= SUBTITLE ================= */}
      <p
        style={{
          fontSize: "1.2rem",
          opacity: 0.75,
          letterSpacing: "0.15em",
          marginBottom: "50px",
        }}
      >
        Formula 1 Driver · Scuderia Ferrari
      </p>

      
      {/* ================= BIO TEXT ================= */}
      <p
        style={{
          maxWidth: "900px",
          lineHeight: "1.9",
          opacity: 0.9,
          marginBottom: "80px",
          fontSize: "1.1rem",
        }}
      >
        Charles Leclerc is a Monégasque Formula 1 driver for{" "}
        <span style={{ color: "#ff2800", fontWeight: 600 }}>
          Scuderia Ferrari
        </span>
        , contracted until at least the end of the 2026 season. Born on October
        16, 1997, he is known for his exceptional one-lap speed and has achieved
        8 career wins and 27 pole positions as of the end of the 2025 F1 season.
        </p>
       <p
        style={{
          maxWidth: "900px",
          lineHeight: "1.9",
          opacity: 0.9,
          marginBottom: "80px",
          fontSize: "1.8rem",
        }}
      >
        <span>🏎️ Car #16 </span> 
       <span> 🎂 Age 28 </span>
        <span> 🇮🇹 Ferrari </span>
       
      </p>
      

    {/* ================= FERRARI DIVIDER ================= */}
<div className="ferrari-divider" />

       {/* ================= STATS CARDS ================= */}
<div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "28px",
    marginBottom: "20px",
  }}
>
  {statCards.map((stat) => (
    <div
      key={stat.label}
      className="stat-card"
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,40,0,0.45)",
        borderRadius: "18px",
        padding: "30px 22px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "2.3rem", marginBottom: "10px" }}>
        {stat.emoji}
      </div>

      <div
        style={{
          fontSize: "3rem",
          color: "#ff2800",
          fontWeight: 700,
          textShadow: "0 0 14px rgba(255,40,0,0.7)",
        }}
      >
        {stat.value}
      </div>

      <div
        style={{
          marginTop: "10px",
          letterSpacing: "0.14em",
          fontSize: "0.8rem",
          opacity: 0.75,
        }}
      >
        {stat.label.toUpperCase()}
      </div>
    </div>
  ))}
</div>
{/* ================= FERRARI DIVIDER ================= */}
<div className="ferrari-divider" />

{/* ================= GLASS CAREER TABLE ================= */}
<div className="glass-table">
  {/* Title */}
  <h3
    style={{
      fontSize: "2.6rem",
      letterSpacing: "0.18em",
      padding: "32px 32px 10px",
      color: "white",
    }}
  >
   🏁 CAREER HIGHLIGHTS
  </h3>

  {/* Subtitle */}
  <p
    style={{
      padding: "0 32px 32px",
      opacity: 0.6,
      fontSize: "1.1rem",
    }}
  >
    Track Record of a Ferrari Star — Speed, Skill & Glory
  </p>

  {[
    ["Team", "Ferrari 🟥"],
    ["Nationality", "Monégasque 🇲🇨"],
    ["Car Number", "16"],
    ["Races Entered", "173 (171 starts)"],
    ["Wins", "8 🏆"],
    ["Podiums", "50 🥈"],
    ["Pole Positions", "27 ⚡"],
    ["Career Points", "1672"],
    ["Best Championship Finish", "2nd (2022)"],
  ].map(([key, value], i) => (
    <>
      <div key={key} className="glass-tile">
        <div className="glass-key">▸ {key}</div>
        <div className="glass-value">{value}</div>
      </div>
    {i !== 8 && <div className="ferrari-divider" />}
    </>
  ))}
</div>

   
     
      {/* ================= SOCIAL PRESENCE ================= */}
      <div style={{ marginTop: "90px" }}>
        <h3 style={{ fontSize: "2.7rem", marginBottom: "20px", color: "#ff2800" }}>
          🌍 Social Media Presence
        </h3>

        <p style={{ fontSize: "1.5rem", opacity:0.8, marginBottom: "16px" }}>
          Charles Leclerc is one of the most followed Formula 1 drivers, actively
          engaging with fans across platforms.
        </p>

        <ul style={{ lineHeight: "2", opacity: 0.9 }}>
          <li>📸 Instagram — 22.1M+</li>
          <li>🐦 X (Twitter) — 3.6M+</li>
          <li>🎵 TikTok — 2M+</li>
          <li>📘 Facebook — 1.2M+</li>
        </ul>
      </div>
    </section>
  );
}
