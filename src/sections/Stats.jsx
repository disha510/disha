import { useEffect, useRef, useState } from "react";

const stats = [
  { label: "Race Wins", value: 8 },
  { label: "Pole Positions", value: 27 },
  { label: "Podiums", value: 50 },
  { label: "Career Points", value: 1672 },
];

export default function Stats() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.4 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;

    stats.forEach((stat, i) => {
      let start = 0;
      const step = Math.ceil(stat.value / 60);

      const interval = setInterval(() => {
        start += step;
        setCounts((prev) => {
          const copy = [...prev];
          copy[i] = start >= stat.value ? stat.value : start;
          return copy;
        });

        if (start >= stat.value) clearInterval(interval);
      }, 30);
    });
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-black flex items-center justify-center"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="stat-card"
          >
            <div className="stat-value">{counts[i]}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
