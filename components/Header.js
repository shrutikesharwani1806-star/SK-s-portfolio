"use client";
import { useEffect, useState, useRef } from "react";

const navLinks = [
  { href: "#home",        label: "Home" },
  { href: "#about",       label: "About" },
  { href: "#skills",      label: "Skills" },
  { href: "#projects",    label: "Projects" },
  { href: "#experience",  label: "Experience" },
  { href: "#contact",     label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  
  const navRef = useRef(null);

  // Track scrolling to set active section and backdrop blur
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map(l => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 180) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run initially
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Update sliding indicator position
  useEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current;
      if (!nav) return;
      const activeEl = nav.querySelector(".nav-link-active");
      if (activeEl) {
        setIndicatorStyle({
          left: activeEl.offsetLeft,
          width: activeEl.offsetWidth,
        });
      }
    };

    // Run immediately and after a minor layout render delay
    updateIndicator();
    const timer = setTimeout(updateIndicator, 60);

    window.addEventListener("resize", updateIndicator);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateIndicator);
    };
  }, [activeSection]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled
            ? "rgba(8, 6, 5, 0.85)"
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.05)" : "1px solid transparent",
          padding: scrolled ? "12px 24px" : "20px 24px",
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="group flex items-center gap-1.5 select-none">
            <span className="font-display text-xl font-bold tracking-tight text-white transition-colors duration-300">Shruti</span>
            <span className="text-rust text-lg font-bold">✦</span>
          </a>

          {/* Desktop nav with Liquid sliding curve indicator */}
          <nav 
            ref={navRef}
            className="hidden md:flex items-center gap-1.5 bg-[#16120e] border border-white/10 px-2 py-1.5 rounded-full h-11 relative"
          >
            {/* Sliding Highlight Pill with Liquid Elastic Curve */}
            <div 
              className="absolute top-1.5 bottom-1.5 bg-[#b7352c] rounded-full transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] z-0"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`
              }}
            >
              {/* Dynamic concave wing effects on the edges to simulate liquid blend */}
              <div className="absolute -left-1.5 top-0 bottom-0 w-1.5 bg-transparent rounded-r-full shadow-[2px_0_0_0_#b7352c] opacity-50 pointer-events-none" />
              <div className="absolute -right-1.5 top-0 bottom-0 w-1.5 bg-transparent rounded-l-full shadow-[-2px_0_0_0_#b7352c] opacity-50 pointer-events-none" />
            </div>

            {navLinks.map(({ href, label }) => {
              const sectionId = href.replace("#", "");
              const isActive = activeSection === sectionId;
              
              return (
                <a
                  key={href}
                  href={href}
                  className={`relative z-10 px-4 py-1.5 font-elite text-[10px] uppercase tracking-[0.2em] font-bold transition-colors duration-300 ${
                    isActive ? "nav-link-active text-white" : "text-white/45 hover:text-white/80"
                  }`}
                >
                  {label}
                </a>
              );
            })}
          </nav>

          {/* Mobile menu trigger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 relative z-50"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <span className="w-5 h-0.5 bg-white/80 transition-transform duration-300" style={{ transform: menuOpen ? "rotate(45deg) translateY(6px)" : "none" }} />
            <span className="w-5 h-0.5 bg-white/80 transition-opacity duration-300" style={{ opacity: menuOpen ? 0 : 1 }} />
            <span className="w-5 h-0.5 bg-white/80 transition-transform duration-300" style={{ transform: menuOpen ? "rotate(-45deg) translateY(-6px)" : "none" }} />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-300"
        style={{
          background: "rgba(8, 6, 5, 0.98)",
          backdropFilter: "blur(20px)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-10px)",
        }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-6">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="font-display text-2xl text-white/70 hover:text-rust transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <p className="font-display text-honey/40 text-sm tracking-widest mt-4 uppercase">— Shruti ✦</p>
        </div>
      </div>
    </>
  );
}
