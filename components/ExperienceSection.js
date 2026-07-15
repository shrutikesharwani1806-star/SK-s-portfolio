"use client";
import React from "react";

const TIMELINE_DATA = [
  {
    year: "2024",
    title: "MERN STACK TRAINING",
    institution: "ESKILLS WEB DEVELOPMENT CLASSES",
    desc: "Acquired deep training in MERN stack architectures, building database models, API handlers, and interactive state containers."
  },
  {
    year: "2024 - 2025",
    title: "FULL STACK WEB DEVELOPMENT",
    institution: "INDEPENDENT / PORTFOLIO CASE STUDIES",
    desc: "Designed and launched multiple full-stack web applications. Managed production databases, deployment configurations, and responsive UI implementations."
  },
  {
    year: "2025 - PRESENT",
    title: "CONTINUOUS LEARNING & SOFTWARE ROLES",
    institution: "FREELANCE & INNOVATION",
    desc: "Actively engineering scalable components, collaborating on open-source repositories, and pursuing professional software engineering roles."
  }
];

export default function ExperienceSection() {
  return (
    <div id="experience" className="w-full flex flex-col justify-between">
      {/* Category Label */}
      <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/10 font-elite text-xs uppercase tracking-[0.2em] font-bold">
        <span className="text-rust font-bold">04</span>
        <span className="text-white/40">•</span>
        <span className="text-white/50">My Journey</span>
      </div>

      {/* Main Title */}
      <h3 className="font-bebas text-5xl sm:text-6xl text-white tracking-tight uppercase leading-none mb-12">
        Experience & <span className="text-rust">Learning</span>
      </h3>

      {/* Grid Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Vertical Timeline (Spans 7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col gap-8 relative border-l border-white/10 pl-6 sm:pl-8 ml-3 py-2">
          {TIMELINE_DATA.map((item, idx) => (
            <div key={idx} className="relative group flex flex-col gap-2 text-left">
              {/* Timeline marker node */}
              <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#b7352c] border border-white/40 shadow-md group-hover:scale-125 transition-transform" />
              
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-elite text-[10px] sm:text-[11px] uppercase tracking-wider text-honey font-bold">
                  {item.year}
                </span>
                <span className="text-[9px] font-mono text-white/30 uppercase tracking-widest hidden sm:inline">
                  {item.institution}
                </span>
              </div>
              
              <h4 className="font-bebas text-xl sm:text-2xl text-white tracking-wide uppercase leading-none">
                {item.title}
              </h4>
              
              <p className="font-body text-sm text-white/80 leading-relaxed mt-1">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Right Column: Premium Core Principles Card (Spans 5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-[#1c2815] border border-white/10 rounded-[4px] shadow-xl text-left">
          
          <div className="flex flex-col gap-4">
            <p className="text-[10px] font-elite uppercase tracking-[0.2em] text-white/40">CORE VALUES</p>
            <h5 className="font-bebas text-3xl text-white tracking-wide leading-none uppercase">
              ENGINEERING PHILOSOPHY
            </h5>
          </div>

          <div className="flex flex-col gap-6 my-8">
            <div className="border-l-2 border-[#b7352c] pl-4">
              <h6 className="font-bebas text-base text-white tracking-widest uppercase">CLEAN ARCHITECTURES</h6>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                Prioritizing modular, scalable, and well-documented component code.
              </p>
            </div>

            <div className="border-l-2 border-[#b7352c] pl-4">
              <h6 className="font-bebas text-base text-white tracking-widest uppercase">USER-CENTRIC DETAILS</h6>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                Obsessively refining responsive layouts, interaction speeds, and pixel placements.
              </p>
            </div>

            <div className="border-l-2 border-[#b7352c] pl-4">
              <h6 className="font-bebas text-base text-white tracking-widest uppercase">ITERATIVE ADAPTABILITY</h6>
              <p className="text-xs text-white/70 mt-1 leading-relaxed">
                Continuously implementing state-of-the-art web paradigms and frameworks.
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 text-[10px] font-elite text-honey tracking-widest uppercase">
            MERN DEVELOPMENT ✦ 2026
          </div>
        </div>

      </div>
    </div>
  );
}
