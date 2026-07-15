"use client";
import { useEffect, useRef, useState } from "react";

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
  threshold = 0.15,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  const transforms = {
    up:    { hidden: "translateY(50px)",  visible: "translateY(0)" },
    down:  { hidden: "translateY(-40px)", visible: "translateY(0)" },
    left:  { hidden: "translateX(-60px)", visible: "translateX(0)" },
    right: { hidden: "translateX(60px)",  visible: "translateX(0)" },
    zoom:  { hidden: "scale(0.88)",       visible: "scale(1)" },
    flip:  { hidden: "perspective(800px) rotateX(30deg)", visible: "perspective(800px) rotateX(0deg)" },
  };

  const t = transforms[direction] || transforms.up;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? t.visible : t.hidden,
        transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
