import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Mail, Sparkles, Github, Linkedin, MessageCircle, Phone, FileText, Briefcase, Award } from 'lucide-react';
import { TypewriterRole } from './TypewriterRole';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [particles, setParticles] = useState<{ id: number; x: number; size: number; duration: number; delay: number; color: string }[]>([]);

  const roles = ["GIS Analyst", "Cartographer", "Web Mapping Developer", "GeoAI Practitioner"];

  const firstName = "Ahmed".split("");
  const lastName = "Abdel Rahim".split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.14,
        delayChildren: 0.15,
      }
    }
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20, 
      filter: "blur(6px)" 
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { 
        type: "spring",
        stiffness: 80,
        damping: 15,
      } 
    }
  };

  const nameContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1,
      }
    }
  };

  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.75,
      rotate: -6,
      filter: "blur(4px)" 
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring",
        stiffness: 130,
        damping: 14,
      }
    }
  };

  // Roles cycle every 2.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [roles.length]);

  // Floating particles background configuration
  useEffect(() => {
    const isMobileDevice = window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches;
    const count = isMobileDevice ? 10 : 30;
    const generated = Array.from({ length: count }, (_, i) => {
      const colors = [
        'rgba(52, 211, 153, 0.15)', // low opacity emerald
        'rgba(34, 211, 238, 0.15)',  // low opacity cyan
        'rgba(255, 255, 255, 0.12)', // low opacity white
      ];
      return {
        id: i,
        x: Math.random() * 100,
        size: Math.random() * 3 + 1, // 1px to 4px
        duration: Math.random() * 25 + 25, // 25s to 50s
        delay: Math.random() * -50, // pre-warm negative delay
        color: colors[Math.floor(Math.random() * colors.length)]
      };
    });
    setParticles(generated);
  }, []);

  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      // Dynamic offset based on scrolled position (matches navbar)
      const offset = window.scrollY > 30 ? 80 : 100;
      const elementPosition = el.getBoundingClientRect().top;
      // Fixed: Using window.scrollY instead of deprecated window.pageYOffset
      const offsetPosition = elementPosition + window.scrollY - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      // Accessibility: manage programmatic focus after navigation
      // Ensure the target element is focusable
      if (!el.hasAttribute('tabindex')) {
        el.setAttribute('tabindex', '-1');
        el.style.outline = 'none';
      }

      // Delay focus slightly to let the smooth scrolling complete cleanly
      setTimeout(() => {
        el.focus({ preventScroll: true });
      }, 600);
    }
  };

  return (
    <div
      id="home"
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-10rem)] flex flex-col justify-center items-center overflow-visible z-10 py-12 md:py-20"
    >
      {/* Ambient glass background glow behind content */}
      <motion.div 
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [0.8, 0.95, 0.8]
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[35%] sm:top-[25%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[85vw] sm:w-[60vw] sm:h-[60vw] max-w-[600px] max-h-[600px] bg-gradient-to-tr from-emerald-500/10 to-teal-500/5 rounded-full blur-[70px] sm:blur-[100px] pointer-events-none z-0" 
      />

      {/* Subtle, low-opacity floating particle background effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full animate-float-particle"
            // Fixed: Safely typing custom CSS variables for React 18+
            style={{
              left: `${p.x}%`,
              bottom: `-20px`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: p.size > 2.5 ? `0 0 10px ${p.color}` : 'none',
              '--duration': `${p.duration}s`,
              '--delay': `${p.delay}s`,
              '--max-opacity': p.size > 2.5 ? 0.6 : 0.35,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Hero Content Grid (centered, z-10) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-6xl select-none w-full"
      >
        {/* Eyebrow */}
        <motion.span 
          variants={itemVariants}
          className="text-[10px] sm:text-xs text-white/70 uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-4 md:mb-6 font-semibold font-sans flex items-center gap-2"
        >
          GEOSPATIAL INSIGHTS & ENGINEERING
        </motion.span>

        {/* Name Title */}
        <motion.h1 
          variants={nameContainerVariants}
          className="text-4xl min-[360px]:text-5xl min-[400px]:text-6xl sm:text-7xl md:text-8xl lg:text-8xl xl:text-9xl font-display leading-[1.0] sm:leading-[0.9] tracking-tight mb-6 md:mb-8 flex flex-col sm:flex-row items-center sm:items-baseline justify-center gap-y-2 sm:gap-y-0 gap-x-1.5 sm:gap-x-4 md:gap-x-6 lg:gap-x-8 overflow-visible select-none"
        >
          {/* First Name: Ahmed */}
          <span className="flex items-baseline font-display font-medium italic whitespace-nowrap">
            {firstName.map((char, index) => {
              const isFirst = index === 0;
              return (
                <motion.span
                  key={`first-${index}`}
                  variants={letterVariants}
                  whileHover={{
                    scale: isFirst ? 1.2 : 1.15,
                    y: isFirst ? -12 : -10,
                    filter: "drop-shadow(0px 0px 15px rgba(255, 255, 255, 0.85))",
                    transition: { type: "spring", stiffness: 400, damping: 8 }
                  }}
                  whileTap={{
                    scale: isFirst ? 1.28 : 1.22,
                    y: isFirst ? -14 : -12,
                    filter: "drop-shadow(0px 0px 20px rgba(255, 255, 255, 0.95))",
                    transition: { type: "spring", stiffness: 400, damping: 8 }
                  }}
                  className={`inline-block origin-bottom cursor-default select-none pb-1 bg-gradient-to-r from-white via-neutral-100 to-neutral-400/80 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(255,255,255,0.12)] pr-[0.15em] -mr-[0.15em] ${
                    isFirst
                      ? "text-[1.22em] font-black"
                      : ""
                  }`}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>

          {/* Last Name: Abdel Rahim */}
          <span className="flex items-baseline font-display font-medium italic whitespace-nowrap">
            {lastName.map((char, index) => {
              if (char === " ") {
                return (
                  <span
                    key={`last-space-${index}`}
                    className="w-[0.25em] sm:w-[0.3em] inline-block"
                  />
                );
              }
              const isCapital = index === 0 || index === 6; // Capital 'A' and 'R' in "Abdel Rahim"
              return (
                <motion.span
                  key={`last-${index}`}
                  variants={letterVariants}
                  whileHover={{
                    scale: isCapital ? 1.2 : 1.15,
                    y: isCapital ? -12 : -10,
                    filter: "drop-shadow(0px 0px 15px rgba(52, 211, 153, 0.85))",
                    transition: { type: "spring", stiffness: 400, damping: 8 }
                  }}
                  whileTap={{
                    scale: isCapital ? 1.28 : 1.22,
                    y: isCapital ? -14 : -12,
                    filter: "drop-shadow(0px 0px 20px rgba(52, 211, 153, 0.95))",
                    transition: { type: "spring", stiffness: 400, damping: 8 }
                  }}
                  className={`inline-block origin-bottom cursor-default select-none pb-1 bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-350 bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(16,185,129,0.2)] pr-[0.15em] -mr-[0.15em] ${
                    isCapital
                      ? "text-[1.22em] font-black"
                      : ""
                  }`}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        </motion.h1>

        {/* Dynamic cycling role text */}
        <motion.div 
          variants={itemVariants}
          className="mb-6 md:mb-8 flex items-center justify-center w-full px-2"
        >
          <div className="relative min-h-[3.5rem] sm:min-h-[3rem] w-full max-w-3xl flex items-center justify-center overflow-visible">
            <AnimatePresence mode="wait">
              <TypewriterRole key={roleIndex} text={roles[roleIndex]} />
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Brief Bio */}
        <motion.p 
          variants={itemVariants}
          className="text-xs sm:text-sm md:text-base text-white/80 max-w-4xl mb-8 md:mb-10 font-sans font-light leading-relaxed px-2 sm:px-0"
        >
          GIS Analyst &amp; Cartographer with 7+ years of experience turning raw spatial data into accurate inventories, clear thematic maps, dashboards, and GeoAI-driven insights.
        </motion.p>

        {/* Quick Resource links - My CV, My Portfolio, My Certificates */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 mb-6 md:mb-8 font-sans w-full max-w-3xl px-4 py-2"
        >
          <a
            href="https://drive.google.com/file/d/1cImMLAujur5RCCz102OPAuJ1qlE6YRaA/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-1 min-[360px]:gap-1.5 rounded-full text-[9px] min-[360px]:text-[10px] sm:text-[11px] md:text-xs font-mono font-bold tracking-wider min-[360px]:tracking-widest uppercase px-3.5 min-[360px]:px-5 sm:px-6 py-2.5 sm:py-3.5 text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer overflow-hidden whitespace-nowrap text-center shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:shadow-[0_0_25px_rgba(16,185,129,0.35)]"
          >
            {/* Specialized premium glowing effects */}
            <div className="absolute inset-0 border border-emerald-500/40 rounded-full transition-all duration-500 group-hover:opacity-0 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-400/10 to-cyan-500/10 blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-emerald-950/20 backdrop-blur-md rounded-full group-hover:inset-[1.5px] group-hover:bg-neutral-950 transition-all duration-300 border border-emerald-500/20 group-hover:border-transparent" />
            <span className="relative z-10 flex items-center gap-1 sm:gap-1.5 text-emerald-300 group-hover:text-white transition-colors duration-300">
              <FileText size={11} className="sm:size-[13px] text-emerald-400 group-hover:text-white" />
              <span>My CV</span>
            </span>
          </a>
          
          <a
            href="https://drive.google.com/file/d/1AGPz8j3lekAo4NBW4CqBu9BhF7-QxY-l/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center rounded-full text-[9px] min-[360px]:text-[10px] sm:text-[11px] md:text-xs font-mono font-bold tracking-wider min-[360px]:tracking-widest uppercase px-3.5 min-[360px]:px-5 sm:px-6 py-2.5 sm:py-3.5 text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer overflow-hidden whitespace-nowrap text-center"
          >
            <div className="absolute inset-0 border border-white/20 rounded-full transition-all duration-300 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-full group-hover:inset-[1.5px] group-hover:bg-neutral-950 transition-all duration-300" />
            <span className="relative z-10 flex items-center gap-1 sm:gap-1.5 text-white group-hover:text-emerald-300 transition-colors duration-300">
              <Briefcase size={11} className="sm:size-[13px] text-emerald-400 group-hover:text-emerald-300" />
              <span>My Portfolio</span>
            </span>
          </a>

          <a
            href="https://drive.google.com/file/d/1mK9noW6DjTDRVUeodoYUBV0HnPYZQneo/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center rounded-full text-[9px] min-[360px]:text-[10px] sm:text-[11px] md:text-xs font-mono font-bold tracking-wider min-[360px]:tracking-widest uppercase px-3.5 min-[360px]:px-5 sm:px-6 py-2.5 sm:py-3.5 text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer overflow-hidden whitespace-nowrap text-center"
          >
            <div className="absolute inset-0 border border-white/20 rounded-full transition-all duration-300 group-hover:opacity-0" />
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-md rounded-full group-hover:inset-[1.5px] group-hover:bg-neutral-950 transition-all duration-300" />
            <span className="relative z-10 flex items-center gap-1 sm:gap-1.5 text-white group-hover:text-emerald-300 transition-colors duration-300">
              <Award size={11} className="sm:size-[13px] text-emerald-400 group-hover:text-emerald-300" />
              <span>My Certificates</span>
            </span>
          </a>
        </motion.div>

        {/* Social Media Links Container - directly under resources */}
        <motion.div 
          variants={itemVariants}
          className="flex items-center justify-center gap-3.5 sm:gap-5 mb-10 md:mb-12"
        >
          <a
            href="tel:+966539826756"
            aria-label="Call"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Phone size={16} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/85" />
          </a>

          <a
            href="http://wa.me/+966539826756"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <MessageCircle size={16} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/85" />
          </a>

          <a
            href="mailto:ahmedmohamed24997@gmail.com"
            aria-label="Email"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Mail size={16} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/85" />
          </a>

          <a
            href="http://www.linkedin.com/in/ahmed-mohamed-abdel-rahim-2310ba20b"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Linkedin size={16} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/85" />
          </a>

          <a
            href="https://github.com/a7medmo7amed997"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-950/20 text-white/70 hover:text-white transition-all duration-300 shadow-lg"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/10 to-teal-400/5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <Github size={16} className="group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 text-emerald-400/85" />
          </a>
        </motion.div>


      </motion.div>

      {/* Bottom Scroll Indicator */}
      <div 
        className="absolute bottom-[-1rem] left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 cursor-pointer select-none" 
        onClick={() => handleScrollTo("portfolio")}
      >
        <span className="text-[10px] text-white/50 tracking-[0.25em] font-medium uppercase">SCROLL</span>
        <div className="w-[1px] h-10 bg-white/20 relative overflow-hidden rounded-full">
          <div className="absolute left-0 top-0 w-full h-[15px] bg-white rounded-full animate-scroll-down" />
        </div>
      </div>
    </div>
  );
}