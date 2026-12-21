"use client";
import React, { useState, useEffect, useRef } from "react";

const PROJECTS_DATA = [
  {
    index: "1",
    title: "MURPHISM ACADEMY",
    sector: "Education / Platform",
    type: "Full Stack Development",
    stack: "Next.js, Tailwind CSS, MongoDB",
    description: "Interactive educational academy platform featuring course dashboards, certification tools, and combo builders.",
    link: "https://murphism.com/",
    image: "/image/murphism.png",
    bg: "#3c200e", // Brown
    numColor: "text-[#1c2815]",
    label: "INTRO 01",
  },
  {
    index: "2",
    title: "LAKSHMI SAREE SANSAR",
    sector: "Fashion / Retail Showroom",
    type: "Solo Full Stack Development",
    stack: "Next.js, MongoDB, Mongoose",
    description: "An ethnic & bridal showroom web platform built independently end-to-end (frontend and backend), where visitors explore trending collections, top sellers, and categorized attire—from party wear to bridal lehengas, sarees, suits, and poshaks.",
    link: "https://lakshmisareesansar.com/",
    image: "/image/lakshmi_saree_sansar.png",
    bg: "#321614", // Deep Maroon Espresso
    numColor: "text-white/10",
    label: "CASE 02",
  },
  {
    index: "3",
    title: "AJAY GENERATORS",
    sector: "Industrial / E-Commerce",
    type: "Full Stack Development",
    stack: "React.js, Node.js, Express, MongoDB",
    description: "An inquiry management web app featuring custom request builders, catalogs, and tracking dashboards.",
    link: "https://ajay-generators.vercel.app/",
    image: "/image/ajay_generators.png",
    bg: "#0d0d0d", // Black
    numColor: "text-[#8a654c]",
    label: "CASE 03",
  },
  {
    index: "4",
    title: "MEDICORE PORTAL",
    sector: "Healthcare / Portal",
    type: "Full Stack Development",
    stack: "React.js, Node.js, Socket.io",
    description: "Healthcare portal featuring appointment booking, diagnostic reporting, and secure patient records.",
    link: "https://medicore-6kuo.onrender.com/",
    image: "/image/medicore.png",
    bg: "#1c2815", // Dark Olive Green
    numColor: "text-[#8a654c]",
    label: "CASE 04",
  },
  {
    index: "5",
    title: "EVENT HUB",
    sector: "Lifestyle / Ticketing",
    type: "Web Application",
    stack: "React.js, MongoDB, Tailwind CSS",
    description: "Event booking platform with ticketing, reviews, credit system & cancellations.",
    link: "https://evanthub-1.onrender.com/",
    image: "/image/eventhub.png",
    bg: "#241430", // Purple
    numColor: "text-white/10",
    label: "CASE 05",
  },
  {
    index: "6",
    title: "CAR RACING GAME",
    sector: "Gaming / Entertainment",
    type: "Frontend Web Game",
    stack: "Next.js, Three.js",
    description: "An interactive, level-based car racing game where players speed through tracks, complete progressive difficulty stages, and beat lap times.",
    link: "https://car-race-sand.vercel.app/",
    image: "/image/carracing.png",
    bg: "#0f172a", // Deep Blue/Slate
    numColor: "text-white/10",
    label: "CASE 06",
  },
  {
    index: "7",
    title: "HRSPHERE",
    sector: "SaaS / Administration",
    type: "Full Stack SaaS Platform",
    stack: "React.js, Node.js, Express.js, Socket.io, MongoDB, Mongoose",
    description: "A multi-tenant SaaS Human Resource Management platform enabling companies to securely handle payroll, attendance logs, and digital employee records.",
    link: "https://hr-management-system-4hp0.onrender.com/",
    image: "/image/hrms.png",
    bg: "#1e293b", // Slate Gray
    numColor: "text-white/10",
    label: "CASE 07",
  }
];

const TOTAL_PROJECTS = PROJECTS_DATA.length;
const ANGLE_STEP = 360 / TOTAL_PROJECTS;

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [dimensions, setDimensions] = useState({ radius: 340, cardWidth: 200, cardHeight: 280, centerSize: 135 });
  const isDragging = useRef(false);
  const startX = useRef(0);
  const currentRotation = useRef(0);

  // Responsive adjustments for the 3D space dimensions (dynamic polygon layout)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) { // mobile
        setDimensions({ radius: 175, cardWidth: 120, cardHeight: 170, centerSize: 80 });
      } else if (window.innerWidth < 1024) { // tablet
        setDimensions({ radius: 245, cardWidth: 160, cardHeight: 220, centerSize: 105 });
      } else { // desktop
        setDimensions({ radius: 340, cardWidth: 200, cardHeight: 280, centerSize: 135 });
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Sync rotation state with activeIndex when not dragging
  useEffect(() => {
    setRotation(-activeIndex * ANGLE_STEP);
    currentRotation.current = -activeIndex * ANGLE_STEP;
  }, [activeIndex]);

  // Drag handlers for mouse & touch
  const handleDragStart = (e) => {
    isDragging.current = true;
    startX.current = e.clientX || (e.touches && e.touches[0].clientX) || 0;
  };

  const handleDragMove = (e) => {
    if (!isDragging.current) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const deltaX = clientX - startX.current;
    
    // Convert swipe delta to rotation degrees
    const dragDegree = (deltaX / window.innerWidth) * 180;
    setRotation(currentRotation.current + dragDegree);
  };

  const handleDragEnd = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    
    // Snap to nearest slot
    const nearestIndex = Math.round(-rotation / ANGLE_STEP);
    const snappedIndex = ((nearestIndex % TOTAL_PROJECTS) + TOTAL_PROJECTS) % TOTAL_PROJECTS;
    
    setActiveIndex(snappedIndex);
    setRotation(-snappedIndex * ANGLE_STEP);
    currentRotation.current = -snappedIndex * ANGLE_STEP;
  };

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % TOTAL_PROJECTS);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + TOTAL_PROJECTS) % TOTAL_PROJECTS);
  };

  const handleCardClick = (idx, e) => {
    // If clicking a side card, rotate it to the front
    if (idx !== activeIndex) {
      e.preventDefault();
      setActiveIndex(idx);
    } else {
      // If clicking the front card, navigate to the project
      window.open(PROJECTS_DATA[idx].link, "_blank");
    }
  };

  const activeProj = PROJECTS_DATA[activeIndex];

  return (
    <div className="w-full flex flex-col items-center">
      {/* Category Header */}
      <div className="w-full flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 font-elite text-xs uppercase tracking-[0.2em] font-bold">
          <span className="text-rust font-bold">03</span>
          <span className="text-white/40">•</span>
          <span className="text-white/50">Selected Cases</span>
        </div>
        <a 
          href="https://github.com/shrutikesharwani1806-star?tab=repositories" 
          target="_blank" 
          rel="noopener noreferrer"
          className="font-elite text-[10px] uppercase tracking-[0.2em] text-honey hover:text-rust transition-colors font-bold relative z-20"
        >
          View All Code →
        </a>
      </div>

      {/* ── 3D CYLINDER CAROUSEL SECTION ── */}
      <div className="w-full max-w-[950px] flex flex-col items-center select-none py-6 sm:py-12">
        
        {/* Perspective viewport wrapper */}
        <div 
          className="relative w-full flex items-center justify-center overflow-visible cursor-grab active:cursor-grabbing"
          style={{ 
            perspective: "1200px",
            height: `${dimensions.cardHeight + 60}px` 
          }}
          onMouseDown={handleDragStart}
          onMouseMove={handleDragMove}
          onMouseUp={handleDragEnd}
          onMouseLeave={handleDragEnd}
          onTouchStart={handleDragStart}
          onTouchMove={handleDragMove}
          onTouchEnd={handleDragEnd}
        >
          
          {/* 3D Rotating cylinder container */}
          <div 
            className="w-full h-full relative"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateX(-6deg) rotateY(${rotation}deg)`,
              transition: isDragging.current ? "none" : "transform 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)"
            }}
          >
            
            {/* Central static anchor image (Shruti Kesharwani) */}
            <div 
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-white/25 shadow-2xl transition-transform duration-300"
              style={{
                width: `${dimensions.centerSize}px`,
                height: `${dimensions.centerSize}px`,
                // opposite rotation so she always faces forward
                transform: `translate(-50%, -50%) rotateY(${-rotation}deg)`,
                zIndex: 1,
                boxShadow: "0 0 30px rgba(0,0,0,0.85)"
              }}
            >
              <img 
                src="/image/own-pic.png" 
                alt="Shruti Kesharwani" 
                className="w-full h-full object-cover object-top filter grayscale contrast-110 pointer-events-none"
              />
            </div>

            {/* Revolving project cards */}
            {PROJECTS_DATA.map((proj, idx) => {
              const theta = idx * ANGLE_STEP;
              const isActive = idx === activeIndex;
              
              return (
                <div
                  key={idx}
                  onClick={(e) => handleCardClick(idx, e)}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col justify-between p-3.5 border transition-all duration-300 overflow-hidden"
                  style={{
                    width: `${dimensions.cardWidth}px`,
                    height: `${dimensions.cardHeight}px`,
                    backgroundColor: proj.bg,
                    borderColor: isActive ? "rgba(255,255,255,0.4)" : "rgba(255,255,255,0.08)",
                    borderRadius: "6px",
                    // GPU 3D Cylinder Positioning
                    transform: `translate(-50%, -50%) rotateY(${theta}deg) translateZ(${dimensions.radius}px)`,
                    backfaceVisibility: "visible",
                    cursor: "pointer",
                    boxShadow: isActive ? "0 10px 30px rgba(0,0,0,0.9)" : "0 5px 15px rgba(0,0,0,0.6)",
                    opacity: isActive ? 1 : 0.45,
                    filter: isActive ? "none" : "grayscale(30%)"
                  }}
                >
                  {/* Card top banner */}
                  <div className="flex justify-between items-center text-[8px] font-elite tracking-wider text-white/30 border-b border-white/5 pb-1.5">
                    <span>{proj.label}</span>
                    <span>ACTIVE</span>
                  </div>

                  {/* Card image container */}
                  <div className="w-full aspect-[16/10] overflow-hidden bg-stone-900 border border-white/5 relative">
                    <img 
                      src={proj.image} 
                      alt={proj.title}
                      className="w-full h-full object-cover filter grayscale contrast-105 pointer-events-none"
                    />
                  </div>

                  {/* Card text content */}
                  <div className="flex flex-col gap-1 text-left">
                    <h5 className="font-bebas text-white text-xl sm:text-2xl tracking-tight leading-none">
                      {proj.title}
                    </h5>
                    <p className="text-[8px] sm:text-[9px] font-elite text-white/55 tracking-wider uppercase truncate">
                      {proj.sector}
                    </p>
                  </div>

                  {/* Card bottom click trigger indicator */}
                  <div className="w-full text-center border-t border-white/5 pt-2 text-[9px] font-elite text-honey group-hover:text-white transition-colors">
                    {isActive ? "LAUNCH SITE ➔" : "SPIN TO FRONT"}
                  </div>
                </div>
              );
            })}

          </div>
        </div>

        {/* Carousel controls (Arrows) */}
        <div className="flex items-center gap-6 mt-4 relative z-20">
          <button 
            onClick={prevProject}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-[#16120e] text-white flex items-center justify-center transition-all hover:scale-105"
          >
            ←
          </button>
          <span className="font-elite text-xs tracking-widest text-white/50">
            {activeIndex + 1} / {TOTAL_PROJECTS}
          </span>
          <button 
            onClick={nextProject}
            className="w-10 h-10 rounded-full border border-white/10 hover:border-white/30 bg-[#16120e] text-white flex items-center justify-center transition-all hover:scale-105"
          >
            →
          </button>
        </div>

      </div>

      {/* ── ACTIVE PROJECT DETAILS PANEL ── */}
      <div 
        className="w-full max-w-[950px] p-6 sm:p-12 border border-white/10 shadow-2xl transition-all duration-500"
        style={{ 
          backgroundColor: activeProj.bg,
          borderRadius: "4px" 
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Details Column */}
          <div className="md:col-span-8 flex flex-col gap-6 text-left">
            <div>
              <p className="text-xs font-elite uppercase tracking-[0.2em] text-white/40 mb-1">SELECTED CASE STUDY</p>
              <h4 className="font-bebas text-white text-5xl sm:text-6xl md:text-7xl tracking-tight uppercase leading-none">
                {activeProj.title}
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-4 border-t border-b border-white/10 py-5">
              <div>
                <p className="text-xs font-elite uppercase tracking-wider text-white/50">SECTOR</p>
                <p className="text-sm sm:text-base font-bold text-white uppercase">{activeProj.sector}</p>
              </div>
              <div>
                <p className="text-xs font-elite uppercase tracking-wider text-white/50">TYPE</p>
                <p className="text-sm sm:text-base font-bold text-white uppercase">{activeProj.type}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-elite uppercase tracking-wider text-white/50 mb-1">PROJECT DESCRIPTION</p>
              <p className="font-body text-sm sm:text-base text-white/95 leading-relaxed">
                {activeProj.description}
              </p>
            </div>

            <div className="flex gap-4">
              <span className="text-xs font-mono uppercase bg-white/5 px-2.5 py-1 text-white/60">
                {activeProj.stack}
              </span>
            </div>
          </div>

          {/* Action Column */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end justify-center h-full min-h-[140px] border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
            <a
              href={activeProj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-white text-black border border-stone-200 px-8 py-4 font-elite text-xs uppercase tracking-widest transition-all duration-300 hover:scale-105 w-full md:w-auto text-center"
            >
              Launch Site <span className="text-rust">➔</span>
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}
