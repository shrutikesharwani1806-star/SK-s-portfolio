"use client";
import React from "react";
import Reveal from "./Reveal";

export default function AboutSection() {
  return (
    <div id="about" className="relative w-full flex flex-col justify-between">
      {/* Category label */}
      <div className="flex items-center gap-2 mb-6 font-elite text-xs uppercase tracking-[0.2em] font-bold">
        <span className="text-rust font-bold">01</span>
        <span className="text-paper/40">•</span>
        <span className="text-paper/50">About Me</span>
      </div>

      {/* Main Dark Collage Container */}
      <div 
        className="relative w-full max-w-[1050px] mx-auto bg-[#0d0d0d] text-[#ffffff] p-6 sm:p-12 md:p-16 border border-white/10 shadow-2xl overflow-hidden"
        style={{ borderRadius: "4px" }}
      >
        
        {/* ── DESKTOP COLLAGE LAYOUT (lg and above) ── */}
        <div className="hidden lg:block relative min-h-[720px] z-10">

          {/* Central Portrait Collage */}
          <div 
            className="absolute left-[48%] top-[45%] -translate-x-1/2 -translate-y-1/2 z-10 w-[240px] bg-[#16120e] p-3.5 pb-8 border border-white/10 shadow-2xl transition-all duration-500 hover:scale-105"
          >
            <div className="relative overflow-hidden w-full h-[280px] bg-stone-900 border border-white/5">
              <img 
                src="/image/own-pic.png" 
                alt="Shruti Kesharwani" 
                className="w-full h-full object-cover object-top filter grayscale contrast-[1.05]" 
              />
            </div>
            <p className="text-center font-display text-white/50 text-xs pt-3 font-semibold tracking-wider uppercase">
              Shruti K. ✦ Portfolio
            </p>
          </div>

          {/* Item 1: Text Block (Top Left) */}
          <div className="absolute left-[-2%] top-[4%] w-[260px] z-20 p-2.5 transition-all duration-300 hover:scale-105">
            <h5 className="font-display text-lg text-rust font-black uppercase tracking-wider mb-3">
              Indore Diary ☕
            </h5>
            <p className="font-body text-sm text-white/80 leading-relaxed">
              Indore is where my story starts. I spend my days writing code, experimenting with backend APIs, and learning new frontend tech. Turning logical challenges into digital systems is my passion.
            </p>
          </div>

          {/* Item 2: Photo Card (Top Right) */}
          <div className="absolute right-[4%] top-[2%] z-20 w-[180px] bg-[#16120e] p-3 pb-6 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105">
            {/* Tech mockup */}
            <div className="w-full aspect-square bg-[#0b0908] flex items-center justify-center text-white/90 p-3 text-[10px] font-mono uppercase text-center leading-normal border border-white/5">
              <div>
                <span className="text-rust font-bold">const</span> dev = &#123;<br />
                &nbsp;&nbsp;role: "MERN Stack",<br />
                &nbsp;&nbsp;focus: "APIs & UI"<br />
                &#125;;
              </div>
            </div>
            <p className="text-center font-display text-white/50 text-[10px] pt-3 tracking-widest uppercase">
              workspace ✦
            </p>
          </div>

          {/* Item 3: Landscape Photo Card (Middle Left) */}
          <div className="absolute left-[-2%] top-[40%] w-[200px] bg-[#16120e] p-2 pb-5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105">
            <div className="w-full aspect-[16/10] bg-stone-900 overflow-hidden border border-white/5">
              <img 
                src="/image/ajay_generators.png" 
                alt="Workspace preview" 
                className="w-full h-full object-cover filter grayscale contrast-105" 
              />
            </div>
            <p className="text-center font-display text-white/50 text-[9px] pt-2 tracking-widest uppercase">
              latest builds ✦
            </p>
          </div>

          {/* Item 4: Dark Kraft/Cardboard Card (Bottom Left) */}
          <div 
            className="absolute left-[-2%] bottom-[6%] w-[280px] z-20 bg-[#221a14] p-5 shadow-lg border border-white/10 transition-all duration-300 hover:scale-105"
          >
            <h5 className="font-display text-sm text-rust font-bold uppercase tracking-wider mb-4 border-b border-white/10 pb-2">
              Credentials
            </h5>
            <ul className="space-y-3 font-elite text-xs text-white/90 font-bold leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>BCA (Pursuing) 2024 - 2027</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>Full Stack Developer (Eskills Certified)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>Core: React, Next.js, Node, Express, MongoDB</span>
              </li>
            </ul>
          </div>

          {/* Item 5: Text Block (Middle Right) */}
          <div className="absolute right-[2%] top-[42%] w-[250px] z-20 transition-all duration-300 hover:scale-105">
            <h5 className="font-display text-lg text-rust font-black uppercase tracking-wider mb-3">
              MERN Stack ✦
            </h5>
            <p className="font-body text-sm text-white/80 leading-relaxed">
              I love engineering solid backend routing and building fluid frontend pages. Having command over databases and API clients lets me build fully functional, beautiful digital solutions.
            </p>
          </div>

          {/* Item 6: Photo Card (Bottom Right) */}
          <div className="absolute right-[4%] bottom-[4%] z-20 w-[180px] bg-[#16120e] p-3 pb-6 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105">
            <div className="w-full aspect-[4/3] bg-stone-900 overflow-hidden border border-white/5">
              <img 
                src="/image/own-pic.png" 
                alt="Shruti working" 
                className="w-full h-full object-cover object-top filter grayscale opacity-85" 
              />
            </div>
            <p className="text-center font-display text-white/50 text-[10px] pt-3 tracking-widest uppercase">
              always learning ✦
            </p>
          </div>

        </div>

        {/* ── MOBILE STACK LAYOUT (lg and below) ── */}
        <div className="block lg:hidden relative z-10 space-y-10 text-white pr-2 sm:pr-4">
          
          {/* Intro Text */}
          <div className="space-y-3">
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white leading-tight">
              I turn ideas into <br />
              <span className="font-display text-rust italic text-3xl font-bold">digital experiences.</span>
            </h3>
            <p className="font-body text-xs sm:text-sm leading-relaxed text-white/80">
              I'm a motivated MERN Stack Developer pursuing a BCA degree and certified in full-stack development. I build robust React.js, Next.js, Node.js, and MongoDB solutions.
            </p>
          </div>

          {/* Main Portrait Card */}
          <div className="relative max-w-[240px] mx-auto bg-[#16120e] p-3.5 pb-6 border border-white/10 shadow-xl">
            <div className="w-full h-[240px] overflow-hidden bg-stone-900 border border-white/5">
              <img 
                src="/image/own-pic.png" 
                alt="Shruti Kesharwani" 
                className="w-full h-full object-cover object-top filter grayscale" 
              />
            </div>
            <p className="text-center font-display text-white/50 text-[10px] pt-3 tracking-widest uppercase">
              Shruti K. ✦ Portfolio
            </p>
          </div>

          {/* Indore Diary Note */}
          <div className="bg-[#16120e] p-5 border border-white/10">
            <h5 className="font-display text-sm text-rust font-black uppercase tracking-wider mb-2">
              Indore Diary ☕
            </h5>
            <p className="font-body text-xs sm:text-sm text-white/80 leading-relaxed">
              Indore is where my story starts. I spend my days writing code, experimenting with backend APIs, and learning new frontend tech. Turning logical challenges into digital systems is my passion.
            </p>
          </div>

          {/* Dark Kraft Credentials Card */}
          <div className="bg-[#221a14] p-5 shadow-md border border-white/10 max-w-[340px] mx-auto">
            <h5 className="font-display text-xs text-rust font-bold uppercase tracking-wider mb-3 border-b border-white/10 pb-1.5">
              Credentials
            </h5>
            <ul className="space-y-2.5 font-elite text-[11px] text-white/90 font-bold leading-normal">
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>BCA (Pursuing) 2024 - 2027</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>Full Stack Developer (Eskills Certified)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rust">✦</span>
                <span>Core: React, Next.js, Node, Express, MongoDB</span>
              </li>
            </ul>
          </div>

          {/* Development Philosophy */}
          <div className="bg-[#16120e] p-5 border border-white/10">
            <h5 className="font-display text-sm text-rust font-black uppercase tracking-wider mb-2">
              MERN Stack ✦
            </h5>
            <p className="font-body text-xs sm:text-sm text-white/80 leading-relaxed">
              I love engineering solid backend routing and building fluid frontend pages. Having command over databases and API clients lets me build fully functional, beautiful digital solutions.
            </p>
          </div>

          {/* Small photo card */}
          <div className="relative max-w-[180px] mx-auto bg-[#16120e] p-3 pb-5 border border-white/10 shadow-md">
            <div className="w-full h-28 bg-stone-900 overflow-hidden border border-white/5">
              <img 
                src="/image/own-pic.png" 
                alt="Shruti working" 
                className="w-full h-full object-cover object-top filter grayscale opacity-85" 
              />
            </div>
            <p className="text-center font-display text-white/50 text-[10px] pt-3 tracking-widest uppercase">
              always learning ✦
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
