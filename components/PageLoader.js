"use client";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [done, setDone] = useState(false);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0); // 0: ink drop, 1: writing, 2: fade out

  useEffect(() => {
    // Progress bar
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + Math.random() * 12;
      });
    }, 80);

    const t1 = setTimeout(() => setPhase(1), 600);
    const t2 = setTimeout(() => setPhase(2), 1800);
    const t3 = setTimeout(() => setDone(true), 2400);

    return () => { clearInterval(interval); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  if (done) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
      style={{
        background: "#0f0c08",
        opacity: phase === 2 ? 0 : 1,
        transition: "opacity 0.6s ease",
        pointerEvents: phase === 2 ? "none" : "all",
      }}
    >
      {/* Diary lines in background */}
      <div className="absolute inset-0 diary-lines-dark opacity-20 pointer-events-none" />

      {/* Ink drop animation */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Feather quill SVG */}
        <div style={{ animation: "featherFloat 3s ease-in-out infinite" }}>
          <svg width="60" height="90" viewBox="0 0 60 90" fill="none" opacity="0.6">
            <path d="M30 4 C45 16, 56 38, 44 62 C37 78, 30 84, 29 88" stroke="#c4883a" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            <path d="M30 4 C15 16, 4 38, 16 62 C23 78, 30 84, 29 88" stroke="#c4883a" strokeWidth="1.5" fill="rgba(196,136,58,0.08)" strokeLinecap="round"/>
            {[16,28,40,54,68].map((y, i) => (
              <line key={i} x1={22 + i} y1={y} x2={38 - i} y2={y + 4} stroke="#c4883a" strokeWidth="0.7" opacity="0.4"/>
            ))}
          </svg>
        </div>

        {/* Name — ink write animation */}
        <div className="text-center">
          <p
            className="font-script text-5xl text-paper"
            style={{
              animation: phase >= 1 ? "inkWrite 1.2s ease forwards" : "none",
              clipPath: phase >= 1 ? undefined : "inset(0 100% 0 0)",
            }}
          >
            Shruti Kesharwani
          </p>
          <p
            className="font-elite text-xs text-honey/50 tracking-[0.35em] uppercase mt-2"
            style={{
              opacity: phase >= 1 ? 1 : 0,
              transition: "opacity 0.6s ease 0.8s",
            }}
          >
            MERN Stack Developer
          </p>
        </div>

        {/* Progress bar — ink spreading */}
        <div className="w-48 h-0.5 bg-paper/10 rounded-full overflow-hidden mt-2">
          <div
            className="h-full rounded-full transition-all duration-200"
            style={{
              width: `${Math.min(progress, 100)}%`,
              background: "linear-gradient(to right, #c4883a, #b7352c)",
            }}
          />
        </div>

        <p className="font-script text-honey/30 text-sm">Opening the diary...</p>
      </div>
    </div>
  );
}
