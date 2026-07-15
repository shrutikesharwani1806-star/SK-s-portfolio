"use client";
import React, { useState } from "react";
import Reveal from "./Reveal";

const SKILLS_DATA = {
  frontend: {
    label: "Frontend",
    skills: [
      { 
        name: "HTML5", 
        color: "#E34F26",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.8 17.6 1-11.2H6.7l.2 2.2h8.3l-.2 2.2H8.8l.2 2.2h6l-.6 6-2.4.8-2.4-.8-.2-1.7H7.2l.3 3.5 4.5 1.5 4.5-1.5.8-9.1z"/></svg>
        )
      },
      { 
        name: "CSS3", 
        color: "#1572B6",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm15.7 14.8.8-9H6.6l.4 4.5h6.3l-.2 2.2H9.2l-.2-2.2H6.7l.4 4.5h8l-.6 6.3-2.5.8-2.5-.8-.2-1.7H6.7l.3 3.5 5 1.7 5-1.7.6-9.1z"/></svg>
        )
      },
      { 
        name: "JavaScript", 
        color: "#F7DF1E",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M0 0h24v24H0V0zm20 18.2c-.3-1-1.3-1.6-2.2-1.4-.9.2-1.3 1-1 2 .3.6.8.8 1.4.8.9 0 1.5-.5 1.8-1.4zM10.8 13v5.2c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2c0-1 .5-1.7 1.3-2l.2-2c-2.2.4-3.7 2.3-3.7 4.7 0 2.6 2.1 4.7 4.7 4.7s4.7-2.1 4.7-4.7V13h-2.8zm11 0c-2.3 0-4.2 1.9-4.2 4.2 0 1 .4 2 1 2.7l-1.7 1.7 2 2 1.7-1.7c.8.6 1.7 1 2.7 1 2.3 0 4.2-1.9 4.2-4.2s-1.9-4.2-4.2-4.2z"/></svg>
        )
      },
      { 
        name: "React.js", 
        color: "#61DAFB",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M24 10.6c0-1-.8-1.9-1.9-2.1 1-.5 1.5-1.6 1.1-2.6-.4-.9-1.4-1.4-2.4-1.1.5-1-.1-2.1-1.1-2.4-1-.3-2 .3-2.4 1.2-.2-1.1-1.1-1.8-2.2-1.8H11c-1.1 0-2 .7-2.2 1.8-.4-.9-1.4-1.5-2.4-1.2-1 .3-1.6 1.4-1.1 2.4-1-.3-2 .2-2.4 1.1-.4 1 .1 2.1 1.1 2.6-1.1.2-1.9 1.1-1.9 2.1v-2.8c0 1 .8 1.9 1.9 2.1-1 .5-1.5 1.6-1.1 2.6.4.9 1.4 1.4 2.4 1.1-.5 1 .1 2.1 1.1 2.4 1 .3 2-.3 2.4-1.2.2 1.1 1.1 1.8 2.2 1.8h2c1.1 0 2-.7 2.2-1.8.4.9 1.4 1.5 2.4 1.2 1-.3 1.6-1.4 1.1-2.4 1 .3 2-.2 2.4-1.1.4-1-.1-2.1-1.1-2.6 1.1-.2 1.9-1.1 1.9-2.1v-2.8zM12 16.5c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z"/></svg>
        )
      },
      { 
        name: "Next.js", 
        color: "#ffffff",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.86 18.324-5.305-6.845V18.1h-1.67V9.453h1.498l4.896 6.353V9.453h1.67v8.871h-1.089z"/></svg>
        )
      },
      { 
        name: "Tailwind CSS", 
        color: "#06B6D4",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 6.018C12 2.693 14.935 0 18.558 0c1.785 0 3.486.696 4.743 1.956L22.25 3.01c-.967-.91-2.274-1.408-3.692-1.408-2.668 0-4.833 2.023-4.833 4.516s2.165 4.516 4.833 4.516c1.418 0 2.725-.498 3.692-1.408l1.05 1.054c-1.257 1.26-2.958 1.956-4.743 1.956-3.623 0-6.558-2.693-6.558-6.018zm-11.3 6C.7 8.693 3.635 6 7.258 6c1.785 0 3.486.696 4.743 1.956L10.95 9.01C9.983 8.1 8.676 7.602 7.258 7.602c-2.668 0-4.833 2.023-4.833 4.516s2.165 4.516 4.833 4.516c1.418 0 2.725-.498 3.692-1.408l1.05 1.054c-1.257 1.26-2.958 1.956-4.743 1.956-3.623 0-6.558-2.693-6.558-6.018z"/></svg>
        )
      }
    ]
  },
  backend: {
    label: "Backend",
    skills: [
      { 
        name: "Node.js", 
        color: "#339933",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0L1.7 5.9v12.2L12 24l10.3-5.9V5.9L12 0zm8.6 17L12 22l-8.6-5V7L12 2l8.6 5v10zM12 5.5c-3.6 0-6.5 2.9-6.5 6.5s2.9 6.5 6.5 6.5 6.5-2.9 6.5-6.5-2.9-6.5-6.5-6.5z"/></svg>
        )
      },
      { 
        name: "Express.js", 
        color: "#ffffff",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M24 11.5c0-.8-.7-1.5-1.5-1.5H1.5C.7 10 0 10.7 0 11.5v1c0 .8.7 1.5 1.5 1.5h21c.8 0 1.5-.7 1.5-1.5v-1zm-18 6c0-.8-.7-1.5-1.5-1.5H1.5C.7 16 0 16.7 0 17.5v1c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5v-1zm18 0c0-.8-.7-1.5-1.5-1.5h-3c-.8 0-1.5.7-1.5 1.5v1c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5v-1zM6 5.5C6 4.7 5.3 4 4.5 4H1.5C.7 4 0 4.7 0 5.5v1C0 7.3.7 8 1.5 8h3C5.3 8 6 7.3 6 6.5v-1zm18 0c0-.8-.7-1.5-1.5-1.5h-3c-.8 0-1.5.7-1.5 1.5v1c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5v-1z"/></svg>
        )
      },
      { 
        name: "REST APIs", 
        color: "#FF6C37",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-8 h-8"><rect x="3" y="11" width="18" height="10" rx="2" /><path d="M12 2v9M8 5h8"/></svg>
        )
      }
    ]
  },
  database: {
    label: "Database",
    skills: [
      { 
        name: "MongoDB", 
        color: "#47A248",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0C5.4 0 0 5.4 0 12c0 4.2 2.2 7.9 5.5 10l.7-2.2C4.1 18.3 3 15.3 3 12c0-5 4-9 9-9s9 4 9 9c0 3.3-1.1 6.3-3.2 7.8l.7 2.2c3.3-2.1 5.5-5.8 5.5-10 0-6.6-5.4-12-12-12zm-2.2 12.8c.4 1.8 1.2 3.4 2.2 4.8 1-1.4 1.8-3 2.2-4.8.2-.9.3-1.8.3-2.8H9.7c0 1 .1 1.9.3 2.8z"/></svg>
        )
      },
      { 
        name: "Mongoose", 
        color: "#880000",
        svg: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="w-8 h-8">
            <path d="M12 2C6.5 2 2 4.5 2 7v10c0 2.5 4.5 5 10 5s10-2.5 10-5V7c0-2.5-4.5-5-10-5z"/>
            <path d="M2 7c0 2.5 4.5 5 10 5s10-2.5 10-5"/>
            <path d="M2 12c0 2.5 4.5 5 10 5s10-2.5 10-5"/>
          </svg>
        )
      }
    ]
  },
  tools: {
    label: "Tools",
    skills: [
      { 
        name: "Git", 
        color: "#F05032",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M23.3 10.9L13.1.7C12.7.3 12 .3 11.6.7L1.4 10.9c-.4.4-.4 1.1 0 1.5l10.2 10.2c.4.4 1.1.4 1.5 0l10.2-10.2c.4-.4.4-1.1 0-1.5zm-11.8 7.3c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5zm0-4.5c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z"/></svg>
        )
      },
      { 
        name: "GitHub", 
        color: "#ffffff",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
        )
      },
      { 
        name: "Docker", 
        color: "#2496ED",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M13.9 11.2h2.2v2.2h-2.2v-2.2zm-2.8 0h2.2v2.2h-2.2v-2.2zm-2.7 0h2.2v2.2H8.4v-2.2zm-2.8 0h2.2v2.2H5.6v-2.2zm5.6-2.7h2.2v2.2h-2.2V8.5zm-2.8 0h2.2v2.2H8.4V8.5zm5.6 0h2.2v2.2h-2.2V8.5zm2.8 0h2.2v2.2h-2.2V8.5zM24 13c0 4.4-3.6 8-8 8H8c-4.4 0-8-3.6-8-8 0-.8.1-1.6.4-2.4l1.8.6C2.1 11.8 2 12.4 2 13c0 3.3 2.7 6 6 6h8c3.3 0 6-2.7 6-6 0-3.3-2.7-6-6-6h-2v2h2c4.4 0 8 3.6 8 8z"/></svg>
        )
      },
      { 
        name: "VS Code", 
        color: "#007ACC",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M23.9 6.5l-2.6-2.4c-.4-.4-1.1-.4-1.5 0L12 11.6 4.2 4.1c-.4-.4-1.1-.4-1.5 0L.1 6.5c-.2.2-.2.6 0 .8L8 12l-7.9 4.7c-.2.2-.2.6 0 .8l2.6 2.4c.4.4 1.1.4 1.5 0L12 12.4l7.8 7.5c.4.4 1.1.4 1.5 0l2.6-2.4c.2-.2.2-.6 0-.8L16 12l7.9-4.7c.2-.2.2-.6 0-.8z"/></svg>
        )
      },
      { 
        name: "Postman", 
        color: "#FF6C37",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.2.6 4.3 1.7 6.2l3-5.2c-.4-.6-.7-1.3-.7-2 0-3.3 2.7-6 6-6s6 2.7 6 6c0 .7-.3 1.4-.7 2l3 5.2c1.1-1.9 1.7-4 1.7-6.2 0-6.6-5.4-12-12-12zm-3.5 12c0-1.9 1.5-3.5 3.5-3.5s3.5 1.5 3.5 3.5-1.5 3.5-3.5 3.5-3.5-1.5-3.5-3.5z"/></svg>
        )
      },
      { 
        name: "Render", 
        color: "#46E3B7",
        svg: (
          <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.6 0 12 0zm0 18c-3.3 0-6-2.7-6-6s2.7-6 6-6 6 2.7 6 6-2.7 6-6 6z"/></svg>
        )
      }
    ]
  }
};

export default function SkillsSection() {
  return (
    <div id="skills" className="relative w-full flex flex-col justify-between">
      {/* Category label */}
      <div className="flex items-center gap-2 mb-6 font-elite text-xs uppercase tracking-[0.2em] font-bold">
        <span className="text-rust font-bold">02</span>
        <span className="text-paper/40">•</span>
        <span className="text-paper/50">My Tech Stack</span>
      </div>

      {/* Main Title */}
      <h3 className="font-display text-3xl font-black text-paper mb-8 leading-tight">
        Technologies <span className="font-display text-rust italic text-4xl font-bold">I work with</span>
      </h3>

      {/* Grid of Columns */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-start flex-1">
        {Object.values(SKILLS_DATA).map((category, catIdx) => (
          <div key={catIdx} className="relative flex flex-col items-center h-full">
            {/* Modern dark category header */}
            <div className="w-full pb-2 mb-6 border-b border-white/10 text-left">
              <span className="font-display text-sm text-rust font-bold uppercase tracking-wider">
                {category.label}
              </span>
            </div>

            {/* Skills Squares list */}
            <div className="w-full grid grid-cols-2 gap-4 mt-2">
              {category.skills.map((skill, skillIdx) => {
                // Inline styles to support dynamic hover borders and backgrounds
                const [isHovered, setIsHovered] = useState(false);
                const skillColor = skill.color || "#ffffff";
                
                return (
                  <div 
                    key={skillIdx}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="flex flex-col items-center justify-center p-4 aspect-square bg-[#16120e] border transition-all duration-300 group cursor-default"
                    style={{ 
                      borderRadius: "4px",
                      borderColor: isHovered ? skillColor : "rgba(255, 255, 255, 0.08)",
                      boxShadow: isHovered ? `0 0 12px ${skillColor}25` : "none",
                      backgroundColor: isHovered ? `${skillColor}08` : "#16120e"
                    }}
                  >
                    <div 
                      className="transition-transform group-hover:scale-110 duration-300"
                      style={{ color: skillColor }}
                    >
                      {skill.svg}
                    </div>
                    <span 
                      className="text-[10px] font-sans uppercase tracking-[0.1em] transition-colors text-center mt-3.5 leading-none font-semibold"
                      style={{ 
                        color: isHovered ? "#ffffff" : "rgba(255, 255, 255, 0.65)"
                      }}
                    >
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
