"use client";
import { useRef, useEffect, useState } from "react";
import Reveal from "./Reveal";

const QUOTES = [
  {
    text: "Clean code matters.",
    sub: "Readability is respect for the next developer.",
    icon: "✦",
    tilt: "-1deg",
  },
  {
    text: "Great UI creates trust.",
    sub: "Design is not decoration — it's communication.",
    icon: "◈",
    tilt: "1.5deg",
  },
  {
    text: "Performance is a feature.",
    sub: "Every millisecond saved is a user kept.",
    icon: "◎",
    tilt: "-1.5deg",
  },
];

function QuoteCard({ quote, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative">
      <div
        className="relative diary-lines p-8 pl-14 shadow-paper"
        style={{
          rotate: quote.tilt,
          borderRadius: "2px 10px 8px 2px",
          background: "linear-gradient(135deg, #f5ead0 0%, #ede0b8 100%)",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.96)",
          transition: `opacity 0.9s ease ${index * 200}ms, transform 0.9s cubic-bezier(0.34,1.56,0.64,1) ${index * 200}ms`,
        }}
      >
        {/* Tape */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 pointer-events-none"
          style={{ background: index % 2 === 0 ? "rgba(196,136,58,0.55)" : "rgba(183,53,44,0.4)", rotate: `${index % 2 === 0 ? "-2" : "2"}deg`, borderRadius: "1px" }}
        />

        {/* Red margin line */}
        <div className="absolute left-10 top-0 bottom-0 w-px bg-red-400/25" />

        {/* Corner fold */}
        <div
          className="absolute top-0 right-0 w-0 h-0 pointer-events-none"
          style={{ borderStyle: "solid", borderWidth: "0 28px 28px 0", borderColor: "transparent rgba(0,0,0,0.12) transparent transparent" }}
        />

        <div className="font-display text-3xl text-rust mb-2 opacity-25">{quote.icon}</div>
        <blockquote className="font-display text-2xl sm:text-3xl text-umber leading-snug mb-3">
          &ldquo;{quote.text}&rdquo;
        </blockquote>
        <p className="font-script text-lg text-umber/55">{quote.sub}</p>

        {/* Wax seal corner */}
        <div className="absolute -bottom-4 -right-4 opacity-55 wax-seal">
          <img
            src="/image/wax-seal.png"
            alt=""
            className="w-12 h-12 object-contain"
            style={{ mixBlendMode: "multiply", filter: "saturate(1.3)" }}
          />
        </div>
      </div>
    </div>
  );
}

export default function CodePhilosophySection() {
  return (
    <section id="philosophy" className="relative py-28 overflow-hidden bg-inkMid">

      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-honey/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-48 h-48 rounded-full bg-rust/5 blur-3xl pointer-events-none" />

      {/* Botanical */}
      <div className="absolute bottom-0 left-0 opacity-10 pointer-events-none">
        <img src="/image/botanical.png" alt="" className="w-48 h-48 object-contain" style={{ filter: "sepia(60%)" }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        <Reveal>
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-elite text-xs text-honey/60 tracking-[0.3em] uppercase">Chapter 6</span>
              <div className="chapter-divider flex-1" />
              <span className="font-elite text-xs text-paper/20 tracking-[0.2em]">06</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-paper mb-2">How I Think</h2>
            <p className="font-script text-3xl sm:text-4xl text-honey mb-5">& Build</p>
            <p className="font-body italic text-paper/40 text-sm max-w-md leading-7">
              These are the principles I've scribbled in the margins of every project — my personal code of code.
            </p>
          </div>
        </Reveal>

        {/* Quote cards — scattered diary notes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {QUOTES.map((q, i) => (
            <QuoteCard key={q.text} quote={q} index={i} />
          ))}
        </div>

        {/* Signature */}
        <Reveal delay={800} direction="up">
          <div className="mt-20 flex flex-col items-center gap-3">
            <div className="w-px h-12 bg-honey/25" />
            <p className="font-script text-2xl text-paper/35">— Shruti Kesharwani</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
