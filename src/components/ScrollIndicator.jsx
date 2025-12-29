import { useEffect, useState } from "react";

export default function ScrollIndicator() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY < 60);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <><div className="ferrari-scroll-text">SCROLL</div>
    <div className="ferrari-scroll">
          <div className="ferrari-line" />
          <div className="ferrari-dot" />
      </div></>
  );
}


