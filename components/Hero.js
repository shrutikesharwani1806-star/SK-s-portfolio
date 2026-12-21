"use client";
import React from "react";

export default function Hero() {
  return (
    <div 
      id="home" 
      className="relative w-full flex flex-col justify-between items-stretch py-[4vh] min-h-[75vh]"
    >
      {/* Main Grid with fluid gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[4vw] items-center">
        
        {/* Left Column: Social Bar (Spans 1 col on lg) */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-center gap-[2vh]">
          <span 
            className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-elite font-bold"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Follow me
          </span>
          <div className="w-px h-[6vh] bg-white/20" />
          {[
            { 
              href: "https://github.com/shrutikesharwani1806-star?tab=repositories", 
              label: "GitHub",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                </svg>
              )
            },
            { 
              href: "https://www.linkedin.com/in/shruti-kesharwani-a5854a380", 
              label: "LinkedIn",
              icon: (
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              )
            },
            { 
              href: "mailto:khushi1806kesharwani@gmail.com", 
              label: "Email",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              )
            }
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-rust hover:border-rust transition-colors"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Middle Column: Editorial Typography (Spans 7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <p className="font-elite text-xs uppercase tracking-[0.25em] text-rust mb-4">
            PORTFOLIO SHOWCASE
          </p>
          <h1 className="font-bebas tracking-tight select-none leading-none">
            <span className="block text-[11vw] lg:text-[7vw] text-white">SHRUTI</span>
            <span className="block text-[9vw] lg:text-[6vw] text-rust">KESARWANI</span>
          </h1>
          <p className="font-elite text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-white/60 mt-6 font-bold">
            MERN STACK DEVELOPER
          </p>
          <p className="mt-6 font-body text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
            I engineer scalable, fast, and responsive full-stack MERN applications using clean architectural principles. Actively seeking software developer opportunities.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-rust hover:bg-rust/95 px-6 py-4 text-[10px] font-elite uppercase tracking-[0.2em] text-white font-bold transition-all hover:scale-[1.02]"
              style={{ borderRadius: "2px" }}
            >
              Explore Cases
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} className="w-3.5 h-3.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-6 py-4 text-[10px] font-elite uppercase tracking-[0.2em] text-white/80 font-bold transition-all hover:scale-[1.02]"
              style={{ borderRadius: "2px" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3.5 h-3.5">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              View Resume
            </a>
            <a
              href="/resume.pdf"
              download="Shruti_Kesharwani_Resume.pdf"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 px-6 py-4 text-[10px] font-elite uppercase tracking-[0.2em] text-white/80 font-bold transition-all hover:scale-[1.02]"
              style={{ borderRadius: "2px" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-3.5 h-3.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
              </svg>
              Download Resume
            </a>
          </div>
        </div>

        {/* Right Column: Sleek Rectangular Card Frame (Spans 4 cols on lg) */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
          
          <div className="w-full max-w-[280px] bg-[#16120e] border border-white/10 rounded-[4px] p-3 shadow-2xl transition-all duration-300 hover:border-white/20 hover:scale-[1.01]">
            <div className="w-full aspect-[4/5] overflow-hidden bg-stone-900 border border-white/5 relative">
              <img
                src="/image/own-pic.png"
                alt="Shruti Kesharwani"
                className="w-full h-full object-cover object-top filter grayscale contrast-[1.05]"
              />
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-2 text-[9px] font-mono text-white/40 uppercase tracking-widest">
              <span>SHRUTI K.</span>
              <span>DEV PORTRAIT</span>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Scroll Bar */}
      <div className="flex items-center gap-2 text-white/30 pt-[4vh] font-bold">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4 animate-bounce">
          <rect x="5" y="2" width="14" height="20" rx="7" />
          <path d="M12 6v4" />
        </svg>
        <span className="text-[10px] uppercase tracking-[0.25em] font-elite font-bold">Scroll Down</span>
      </div>
    </div>
  );
}
