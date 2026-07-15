"use client";
import Reveal from "./Reveal";

const BUILD_TYPES = [
  {
    label: "SaaS Platforms",
    icon: "☁️",
    desc: "Scalable cloud-based applications with subscription logic, dashboards and multi-user systems.",
    tilt: "-1.5deg",
    tape: "rgba(196,136,58,0.5)",
  },
  {
    label: "HRMS",
    icon: "👥",
    desc: "HR management systems with employee records, payroll views, attendance and leave management.",
    tilt: "1deg",
    tape: "rgba(183,53,44,0.4)",
  },
  {
    label: "Healthcare Apps",
    icon: "🏥",
    desc: "Medical platforms with AI-powered lab analysis, doctor booking, patient portals and health records.",
    tilt: "-1deg",
    tape: "rgba(138,158,122,0.5)",
  },
  {
    label: "Booking Platforms",
    icon: "📅",
    desc: "End-to-end booking systems with real-time availability, payments, notifications and reviews.",
    tilt: "2deg",
    tape: "rgba(196,136,58,0.5)",
  },
  {
    label: "E-commerce",
    icon: "🛒",
    desc: "Full-featured online stores with product catalogs, carts, checkout flows and order tracking.",
    tilt: "-0.5deg",
    tape: "rgba(183,53,44,0.4)",
  },
  {
    label: "Academy Websites",
    icon: "🎓",
    desc: "Educational platforms with course management, enrollment systems, student dashboards and certifications.",
    tilt: "1.5deg",
    tape: "rgba(138,158,122,0.5)",
  },
];

export default function WhatIBuildSection() {
  return (
    <section id="what-i-build" className="relative py-28 overflow-hidden bg-inkMid">

      {/* Background grain texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='200' height='200' filter='url(%23n)' opacity='1'/></svg>")`,
          backgroundSize: "200px 200px",
        }}
      />

      {/* Warm ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-40 rounded-full bg-honey/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">

        <Reveal>
          <div className="mb-14">
            <div className="flex items-center gap-4 mb-5">
              <span className="font-elite text-xs text-honey/60 tracking-[0.3em] uppercase">Chapter 2</span>
              <div className="chapter-divider flex-1" />
              <span className="font-elite text-xs text-paper/20 tracking-[0.2em]">02</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-paper leading-tight mb-2">The Things</h2>
            <p className="font-script text-3xl sm:text-4xl text-honey leading-tight mb-5">I love to build</p>
            <p className="max-w-lg font-body italic text-paper/45 text-base leading-7">
              Every project is a new chapter. Here are the kinds of stories I write in code...
            </p>
          </div>
        </Reveal>

        {/* Cards — scattered sticky notes */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {BUILD_TYPES.map((item, i) => (
            <Reveal key={item.label} delay={i * 80} direction="up">
              <div
                className="relative p-7 group hover:-translate-y-2 transition-all duration-400 overflow-hidden cursor-default"
                style={{
                  rotate: item.tilt,
                  borderRadius: "2px",
                  background: "linear-gradient(135deg, #f5ead0 0%, #ede0b8 100%)",
                  boxShadow: "4px 4px 16px rgba(0,0,0,0.45), 0 1px 4px rgba(0,0,0,0.25)",
                  transitionTimingFunction: "cubic-bezier(0.34,1.56,0.64,1)",
                }}
              >
                {/* Tape strip */}
                <div
                  className="absolute -top-3 left-8 w-20 h-5 pointer-events-none"
                  style={{ background: item.tape, rotate: "-2deg", borderRadius: "1px" }}
                />

                {/* Corner fold */}
                <div
                  className="absolute top-0 right-0 w-0 h-0 pointer-events-none"
                  style={{ borderStyle: "solid", borderWidth: "0 28px 28px 0", borderColor: "transparent rgba(0,0,0,0.15) transparent transparent" }}
                />

                {/* Red margin line */}
                <div className="absolute left-10 top-0 bottom-0 w-px bg-red-400/20" />

                <div className="pl-4">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="font-display text-lg text-umber mb-3 group-hover:text-rust transition-colors duration-300">
                    {item.label}
                  </h3>
                  <p className="text-sm font-body text-umber/65 leading-6">
                    {item.desc}
                  </p>
                </div>

                {/* Bottom glow line on hover */}
                <div className="absolute bottom-0 left-0 h-0.5 bg-rust transition-all duration-500 w-0 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={500} direction="up">
          <div className="mt-16 flex flex-col items-center gap-3">
            <div className="w-px h-12 bg-honey/25" />
            <p className="font-script text-2xl text-honey/60">...and always learning more ♡</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
