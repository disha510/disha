import { useEffect, useRef, useState } from "react";
import ScrollIndicator from "../components/ScrollIndicator";

const quote = "Every race is a chance to push limits";

export default function Home() {
  const audioRef = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const playAudio = () => {
      if (!soundEnabled && audioRef.current) {
        audioRef.current.volume = 0.6;
        audioRef.current.play().catch(() => {});
        setSoundEnabled(true);
      }
    };
    window.addEventListener("click", playAudio);
    return () => window.removeEventListener("click", playAudio);
  }, [soundEnabled]);

  return (
    <section className="hero-section" id="home">
      {/* VIDEO */}
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        src="/hero.mp4"
      />

      {/* OVERLAY */}
      <div className="hero-overlay" />

      {/* CONTENT */}
      <div className="hero-content">
        <h1
          className="glow-text drop-in"
          style={{
            fontSize: "10rem",
            lineHeight: "0.9",
            letterSpacing: "0.25em",
          }}
        >
          CHARLES
          <br />
          LECLERC
        </h1>

        <p style={{ marginTop: "1.5rem", fontSize: "1.5rem", color:"white" }}>
          {quote.split("").map((char, i) => (
            <span
              key={i}
              className="quote-letter"
              style={{ animationDelay: `${1.2 + i * 0.05}s` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>

        {!soundEnabled && (
          <p style={{ marginTop: "1rem", fontSize: "0.9rem", color:"white"}}>
            CLICK ANYWHERE TO ENABLE SOUND
          </p>
        )}
      </div>

      <audio ref={audioRef} src="/hero-audio.mp3" />
      <ScrollIndicator />
    </section>
  );
}
