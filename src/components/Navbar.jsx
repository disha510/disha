import { useEffect, useState } from "react";
import "./Navbar.css";

const sections = [
  { id: "home", label: "Home" },
  { id: "timeline", label: "Timeline" },
  { id: "stats", label: "Stats" },
  { id: "media", label: "Media" },
  { id: "fan", label: "Fan" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [progress, setProgress] = useState(0);
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  /* SECTION HIGHLIGHT */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* SCROLL PROGRESS */
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress((scrollTop / height) * 100);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* THEME */
  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      {/* PROGRESS BAR */}
      <div className="scroll-progress">
        <span style={{ width: `${progress}%` }} />
      </div>

      <nav className="navbar">
        <div className="navbar-inner">
          <span className="logo">LECLERC</span>

          <ul className="nav-links">
            {sections.map((sec) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={active === sec.id ? "active" : ""}
                >
                  {sec.label}
                </a>
              </li>
            ))}
          </ul>

          {/* THEME TOGGLE */}
          <button
            className="theme-toggle"
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>
    </>
  );
}
