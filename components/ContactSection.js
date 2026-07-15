"use client";
import React, { useState } from "react";

export default function ContactSection() {
  const [open, setOpen] = useState(false);

  return (
    <div id="contact" className="w-full flex flex-col justify-between items-stretch py-[2vh]">
      {/* Category Label */}
      <div className="flex items-center gap-2 mb-8 pb-4 border-b border-white/10 font-elite text-xs uppercase tracking-[0.2em] font-bold">
        <span className="text-rust font-bold">05</span>
        <span className="text-white/40">•</span>
        <span className="text-white/50">Let's Connect</span>
      </div>

      {/* Main Title using high-impact editorial font */}
      <h3 className="font-bebas text-5xl sm:text-6xl text-white tracking-tight uppercase leading-none mb-12">
        Let's build something <span className="text-rust">amazing together</span>
      </h3>

      {/* Contact Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[4vw] items-stretch">
        
        {/* Left Side: Contact Details Card (Spans 7 cols on lg) */}
        <div className="lg:col-span-7 flex flex-col gap-4 text-left justify-center">
          
          <a
            href="mailto:shrutikesarwani1806@gmail.com"
            className="group flex items-center gap-4 p-4 transition-all duration-300 bg-[#16120e] hover:bg-[#1f1a15] border border-white/10 rounded-[2px]"
          >
            <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:text-honey group-hover:border-honey transition-colors flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-elite uppercase tracking-[0.2em] text-white/40 mb-0.5 font-bold">Email Address</p>
              <p className="text-sm font-mono text-white/80 group-hover:text-white transition-colors truncate">shrutikesarwani1806@gmail.com</p>
            </div>
          </a>

          <a
            href="tel:+919244215618"
            className="group flex items-center gap-4 p-4 transition-all duration-300 bg-[#16120e] hover:bg-[#1f1a15] border border-white/10 rounded-[2px]"
          >
            <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 group-hover:text-honey group-hover:border-honey transition-colors flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-elite uppercase tracking-[0.2em] text-white/40 mb-0.5 font-bold">Phone Number</p>
              <p className="text-sm font-mono text-white/80 group-hover:text-white transition-colors truncate">+91 9244215618</p>
            </div>
          </a>

          <div className="flex items-center gap-4 p-4 bg-[#16120e] border border-white/10 rounded-[2px]">
            <div className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div className="min-w-0">
              <p className="text-[9px] font-elite uppercase tracking-[0.2em] text-white/40 mb-0.5 font-bold">Office Location</p>
              <p className="text-sm font-mono text-white/80 truncate">Indore, Madhya Pradesh, India</p>
            </div>
          </div>

          {/* Social Icons row */}
          <div className="mt-4 flex items-center gap-3">
            {[
              { 
                href: "https://github.com/shrutikesharwani1806-star?tab=repositories", 
                label: "GitHub",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                  </svg>
                )
              },
              { 
                href: "https://www.linkedin.com/in/shruti-kesharwani-a5854a380", 
                label: "LinkedIn",
                icon: (
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                )
              },
              { 
                href: "https://t.me/shrutikesarwani1806", 
                label: "Telegram",
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                    <path d="m22 2-7 20-4-9-9-4Z"/>
                    <path d="M22 2 11 13"/>
                  </svg>
                )
              }
            ].map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="w-9 h-9 rounded-[2px] border border-white/10 flex items-center justify-center text-white/50 hover:text-honey hover:border-honey hover:bg-[#16120e] transition-all"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Right Side: Interactive Minimal Envelope (Spans 5 cols on lg) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          
          <div
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            className="relative w-full max-w-[260px] cursor-pointer select-none"
            style={{ perspective: "800px" }}
          >
            {/* Envelope Base */}
            <div
              className="relative shadow-2xl bg-[#594a3e] border border-white/5"
              style={{ 
                borderRadius: "2px", 
                paddingBottom: "68%",
                boxShadow: "0 10px 30px rgba(0,0,0,0.6)"
              }}
            >
              {/* V-shape fold details */}
              <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
                <div className="absolute bottom-0 left-0 w-0 h-0"
                  style={{ borderStyle: "solid", borderWidth: "70px 0 0 130px", borderColor: "transparent transparent transparent #473a30" }} />
                <div className="absolute bottom-0 right-0 w-0 h-0"
                  style={{ borderStyle: "solid", borderWidth: "70px 130px 0 0", borderColor: "transparent #473a30 transparent transparent" }} />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0"
                  style={{ borderStyle: "solid", borderWidth: "0 95px 70px 95px", borderColor: "transparent transparent #524337 transparent" }} />
              </div>

              {/* Envelope Flap */}
              <div
                className="absolute top-0 left-0 right-0 z-20 pointer-events-none"
                style={{
                  height: "50%",
                  transformOrigin: "top center",
                  transform: open ? "rotateX(-160deg)" : "rotateX(0deg)",
                  transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
                  <div
                    className="w-full h-0"
                    style={{ borderStyle: "solid", borderTopColor: "#473a30", borderColor: "transparent", borderTopWidth: "90px", borderLeftWidth: "50%", borderRightWidth: "50%", maxWidth: "100%" }}
                  />
                </div>
                <div className="absolute inset-0 bg-[#4c3f34]" />
              </div>

              {/* Letter - slides up on open */}
              <div
                className="absolute inset-x-3 transition-all duration-500 ease-out"
                style={{
                  bottom: "12px",
                  zIndex: open ? 30 : 10,
                  transform: open ? "translateY(-95px)" : "translateY(0)",
                }}
              >
                <div
                  className="relative p-5 shadow-2xl text-center bg-[#1c1613] border border-white/10 rounded-[2px]"
                >
                  <p className="font-bebas text-xl text-rust tracking-wider uppercase mb-1">Get in touch</p>
                  <p className="font-body text-[11px] text-white/80 leading-relaxed uppercase tracking-wider">
                    I am actively seeking full-time opportunities, internships, and freelance developer projects.
                  </p>
                  <p className="font-elite text-[9px] text-honey mt-4 tracking-widest uppercase">— SHRUTI K. ✦</p>
                </div>
              </div>

            </div>

            <p className="text-center font-elite text-honey/40 text-[9px] tracking-widest uppercase mt-4">
              {open ? "ACTIVE ENVELOPE" : "HOVER TO OPEN ✦"}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
