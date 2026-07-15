"use client";
import Header              from "@/components/Header";
import Hero                from "@/components/Hero";
import AboutSection        from "@/components/AboutSection";
import SkillsSection       from "@/components/SkillsSection";
import ProjectsSection     from "@/components/ProjectsSection";
import ExperienceSection   from "@/components/ExperienceSection";
import ContactSection      from "@/components/ContactSection";
import PageLoader          from "@/components/PageLoader";
import ParticleCanvas      from "@/components/ParticleCanvas";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#080605] text-paper relative selection:bg-rust/20 selection:text-white overflow-x-hidden">
      {/* Interactive Code & Particle Parallax Background */}
      <ParticleCanvas />

      {/* Global Page Loader */}
      <PageLoader />

      {/* Navigation Header */}
      <Header />

      {/* Hero Section */}
      <section id="home" className="relative pt-[12vh] pb-[6vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <Hero />
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
        <div className="w-full h-px bg-white/10 opacity-25" />
      </div>

      {/* About Section */}
      <section id="about" className="relative py-[8vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <AboutSection />
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
        <div className="w-full h-px bg-white/10 opacity-25" />
      </div>

      {/* Skills Section */}
      <section id="skills" className="relative py-[8vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <SkillsSection />
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
        <div className="w-full h-px bg-white/10 opacity-25" />
      </div>

      {/* Projects Section */}
      <section id="projects" className="relative py-[8vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <ProjectsSection />
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
        <div className="w-full h-px bg-white/10 opacity-25" />
      </div>

      {/* Experience Section */}
      <section id="experience" className="relative py-[8vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <ExperienceSection />
        </div>
      </section>

      {/* Editorial Line Divider */}
      <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
        <div className="w-full h-px bg-white/10 opacity-25" />
      </div>

      {/* Contact Section */}
      <section id="contact" className="relative py-[8vh] bg-transparent z-10">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw]">
          <ContactSection />
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full border-t border-white/10 bg-[#080605] py-10 text-center relative z-20">
        <div className="max-w-[1400px] mx-auto px-[4vw] sm:px-[6vw] lg:px-[8vw] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-elite text-xs text-white/30 italic">Thank you for visiting my portfolio.</p>
          <p className="font-elite text-[9px] uppercase tracking-[0.2em] text-white/20">
            © 2026 Shruti Kesharwani. All Rights Reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
