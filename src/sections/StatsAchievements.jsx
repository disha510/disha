import { useState } from "react";
import "./StatsAchievements.css";
import { label } from "framer-motion/client";

export default function StatsAchievement() {
  const [filter, setFilter] = useState("all");
  const [sortKey, setSortKey] = useState("year");

  const stats = [
    { label: "Race Wins", value: 8, max: 10 },
    { label: "Podiums", value: 50, max: 100 },
    { label: "Pole Positions", value: 27, max: 30 },
    { label: "Career Points", value: 1672, max: 2000 },
    { label: "Fastest Laps", value: 5, max: 20 },
    { label: "Races Entered", value: 173, max: 200 },
  ];

  const achievements = [
    { title: "Monaco GP Winner", year: 2024, team: "Ferrari" },
    { title: "Italian GP Winner", year: 2019, team: "Ferrari" },
    { title: "Belgian GP Winner", year: 2019, team: "Ferrari" },
    { title: "F2 Champion", year: 2017, team: "PREMA" },
    { title: "GP3 Champion", year: 2016, team: "ART" },
  ];

  const filtered = achievements.filter((a) =>
    filter === "all" ? true : a.team === filter
  );

  const sorted = [...filtered].sort((a, b) =>
    sortKey === "year"
      ? b.year - a.year
      : a.title.localeCompare(b.title)
  );

  return (
    <section id="stats" className="stats-section">
      <h2 className="stats-title">STATS & ACHIEVEMENTS</h2>

      {/* 📊 Stat Bars */}
      <div className="stat-bars">
        {stats.map((s, i) => (
          <div className="stat" key={i}>
            <span>{s.label}</span>
            <div className="bar">
              <div
                className="fill"
                style={{ width: `${(s.value / s.max) * 100}%` }}
              ></div>
            </div>
            <strong>{s.value}</strong>
          </div>
        ))}
      </div>

      {/* 🏅 Badges */}
      <div className="badges">
        <div className="badge">🏁 Monaco Winner</div>
        <div className="badge">🏆 F2 Champion</div>
        <div className="badge">🔥 Ferrari Pole King</div>
        <div className="badge">🥇 GP3 Champion</div>
        <div className="badge">🚀 Fastest Laps Leader</div>
        <div className="badge">🎯 Most Pole Positions- without a World Drivers' Championship</div>
        </div>

      {/* 🎛 Controls */}
      <div className="controls">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("Ferrari")}>Ferrari</button>
        <button onClick={() => setFilter("PREMA")}>Junior</button>

        <button onClick={() => setSortKey("year")}>Sort by Year</button>
        <button onClick={() => setSortKey("title")}>Sort by Title</button>
      </div>

      {/* 📋 Table */}
      <table className="stats-table">
        <thead>
          <tr>
            <th>Achievement</th>
            <th>Year</th>
            <th>Team</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((a, i) => (
            <tr key={i}>
              <td>{a.title}</td>
              <td>{a.year}</td>
              <td>{a.team}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
