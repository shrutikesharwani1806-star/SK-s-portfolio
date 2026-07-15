"use client";
import React from "react";

export default function KindWordsSection() {
  return (
    <div id="testimonials" className="w-full flex flex-col justify-between">
      {/* Category Label */}
      <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/10 font-elite text-xs uppercase tracking-[0.2em] font-bold">
        <span className="text-rust font-bold">05</span>
        <span className="text-white/40">•</span>
        <span className="text-white/50">Kind Words</span>
      </div>

      {/* Main Title */}
      <h3 className="font-bebas text-5xl sm:text-6xl text-white tracking-tight uppercase leading-none mb-12">
        What People <span className="text-rust">Say</span>
      </h3>

      {/* Testimonials Editorial Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Column: Testimonial Quote (Spans 7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col justify-center relative p-6 sm:p-10 border border-white/10 bg-[#16120e] rounded-[4px] shadow-lg text-left">
          {/* Large quotation mark decoration */}
          <span className="absolute -top-3 left-4 text-[10rem] font-bebas text-white/[0.04] leading-none select-none pointer-events-none">
            “
          </span>
          
          <p className="font-body text-base sm:text-lg md:text-xl leading-relaxed text-white/95 relative z-10 italic">
            "Shruti is a dedicated developer with strong problem-solving skills and a passion for building clean and efficient web applications."
          </p>
          
          <div className="mt-8 border-t border-white/5 pt-4 flex items-center justify-between">
            <p className="font-elite text-xs uppercase tracking-[0.2em] text-honey font-bold">
              — Eskills Web Development Classes
            </p>
            <span className="text-[10px] font-mono text-white/35 uppercase tracking-wider">
              Training Certification
            </span>
          </div>
        </div>

        {/* Right Column: Decorative Branding Card (Spans 5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 bg-[#241430] border border-white/10 rounded-[4px] shadow-xl text-left">
          <div className="flex flex-col gap-4">
            <p className="text-[10px] font-elite uppercase tracking-[0.2em] text-white/40">PROFESSIONAL STATUS</p>
            <h5 className="font-bebas text-3xl text-white tracking-wide leading-none uppercase">
              ACTIVE ENGAGEMENT
            </h5>
          </div>

          <div className="my-8">
            <p className="font-body text-sm text-white/80 leading-relaxed">
              Always expanding my engineering stack, integrating modern user patterns, and deploying production-ready platforms.
            </p>
            <p className="font-display text-white/95 text-lg font-bold tracking-tight mt-6">
              Shruti Kesharwani
            </p>
            <p className="font-elite text-[10px] uppercase text-honey tracking-widest mt-1">
              MERN Stack Architect
            </p>
          </div>

          <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[10px] font-elite text-white/40 tracking-wider">
            <span>LOCATED IN INDIA</span>
            <span className="text-honey">AVAILABLE NOW ➔</span>
          </div>
        </div>

      </div>
    </div>
  );
}
