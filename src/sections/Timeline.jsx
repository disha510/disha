import { useEffect, useRef } from "react";
import "./Timeline.css";

export default function Timeline() {
  const wrapperRef = useRef(null);

  const data = [
    {
      period: "2005–2013",
      title: "Early Years & Karting",
      milestones: [
        "2005: Started karting, inspired by his father.",
        "2009: Youngest winner of the French Cadet Championship.",
        "2010–11: Won Monaco Kart Cup & CIK-FIA World Cup.",
        "2013: Won CIK-FIA World Karting Championship.",
      ],
      img: "/timeline/karting.jpg",
    },
    {
      period: "2014–2017",
      title: "Junior Formulas & Ferrari Academy",
      milestones: [
        "2014: Formula Renault 2.0",
        "2015: European Formula 3",
        "2016: Ferrari Driver Academy",
        "2017: Won GP3 & Formula 2",
      ],
      img: "/timeline/f2.jpg",
    },
    {
      period: "2018",
      title: "F1 Debut – Sauber",
      milestones: [
        "Consistent points finishes",
        "Finished 13th in standings",
      ],
      img: "/timeline/sauber.jpg",
    },
    {
      period: "2019",
      title: "Ferrari Breakthrough",
      milestones: [
        "First wins at Spa & Monza",
        "Second-youngest pole sitter",
      ],
      img: "/timeline/monza.jpg",
    },
    {
      period: "2022–Present",
      title: "Ferrari Title Contender",
      milestones: [
        "Multiple wins",
        "Monaco GP victory",
        "Consistent podium finishes",
      ],
      img: "/timeline/monaco.jpg",
    },
  ];

  /* 🧲 Magnetic Hover */
  useEffect(() => {
    const cards = document.querySelectorAll(".timeline-card");

    cards.forEach((card) => {
      const strength = 20;

      const move = (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        card.style.transform = `
          translate(${x / strength}px, ${y / strength}px)
          scale(1.06)
        `;
      };

      const reset = () => {
        card.style.transform = "translate(0,0) scale(1)";
      };

      card.addEventListener("mousemove", move);
      card.addEventListener("mouseleave", reset);
    });
  }, []);

 

   

  /* 🌊 Motion Flow on Scroll */
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let last = 0;

    const onScroll = () => {
      const delta = wrapper.scrollLeft - last;
      document.querySelectorAll(".timeline-card").forEach((card) => {
        card.style.rotate = `${delta * 0.02}deg`;
      });
      last = wrapper.scrollLeft;
    };

    wrapper.addEventListener("scroll", onScroll);
    return () => wrapper.removeEventListener("scroll", onScroll);
  }, []);

  return (

    <section id="timeline"className="timeline-section">
      <div className="timeline-pin">
        <h2 className="timeline-title">CAREER TIMELINE</h2>

        <div className="timeline-scroll-wrapper" ref={wrapperRef}>
          <div className="timeline-track">
            {data.map((item, i) => (
              <div className="timeline-card" key={i}>
                <img src={item.img} alt={item.title} />
                <h3>{item.period}</h3>
                <h4>{item.title}</h4>
                <ul>
                  {item.milestones.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
