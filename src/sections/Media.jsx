import { useEffect, useRef } from "react";
import "./Media.css";

const mediaItems = [
  { id: 1, src: "/media/i2.jpg" },
  { id: 2, src: "/media/i3.jpg" },
  { id: 3, src: "/media/i4.jpg" },
  { id: 4, src: "/media/i5.jpg" },
  { id: 5, src: "/media/i6.jpg" },
  { id: 6, src: "/media/i7.jpg" },
  { id: 7, src: "/media/i8.jpg" },
  { id: 8, src: "/media/i9.jpg" },
  { id: 9, src: "/media/i10.jpg" },
  { id: 10, src: "/media/i11.jpg" },
  { id:11, src: "/media/i12.jpg" },
  { id:12, src: "/media/i13.jpg" },
  { id:13, src: "/media/i14.jpg" },
  
  
];

export default function MediaGallery() {
  const itemsRef = useRef([]);
  const titleRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    if (titleRef.current) observer.observe(titleRef.current);
    itemsRef.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="media" className="media-section">
      <h2 ref={titleRef} className="media-title">
        Media gallery
      </h2>

      <div className="media-grid">
        {mediaItems.map((item, i) => (
          <div
            key={item.id}
            ref={(el) => (itemsRef.current[i] = el)}
            className="media-card"
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <span className="glow-trail" />
            <img src={item.src} alt="" loading="lazy" />
          </div>
        ))}
      </div>
    </section>
  );
}
