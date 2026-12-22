import { motion } from 'motion/react';
import { User, Camera, Compass, MapPin, Globe, Mail, Phone, GraduationCap } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';
import SectionHeader from './SectionHeader';

// ==========================================
// CUSTOMIZE YOUR PHOTO HERE:
// Simply place your photo in the public folder (e.g., public/profile.jpg) 
// and update this string to "/profile.jpg" or use any web URL.
// ==========================================
const PROFILE_IMAGE = "/profile.jpg"; 

export default function About() {

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  // Professional facts — read like fields on a survey datasheet, not a generic info card
  const professionalFacts = [
    { icon: MapPin, label: 'Based In', value: 'Riyadh, Saudi Arabia' },
    { icon: GraduationCap, label: 'Education', value: "B.A. Geography, Cairo University" },
    { icon: Globe, label: 'Nationality', value: 'Egyptian' },
  ];

  return (
    <motion.div
      id="about"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-35px" }}
      className="py-8 sm:py-12 lg:py-16 flex flex-col gap-5 sm:gap-6 scroll-mt-28 w-full selection:bg-emerald-500/20"
    >
      {/* Title */}
      <SectionHeader
        titleText="About"
        titleAccent="Me"
        subtitle="Get To Know Me"
        className="mb-10"
      />

      {/* PRIMARY ROW: Image + Identity/Bio side by side — bio gets top billing */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">

        {/* DESKTOP ONLY: Left Side Profile Image (hidden on mobile, visible on desktop lg screen) */}
        <motion.div 
          variants={itemVariants} 
          className="hidden lg:flex lg:col-span-4 xl:col-span-4 lg:justify-start justify-center w-full lg:h-full"
        >
          {PROFILE_IMAGE ? (
            <div 
              data-cursor="profile"
              data-cursor-title="Ahmed Mohamed"
              data-cursor-details="GIS & DEV"
              className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[340px] xl:max-w-[360px] aspect-[4/5] lg:aspect-auto lg:h-full rounded-[1.5rem] overflow-hidden group/image shadow-2xl border border-white/5 bg-neutral-900"
            >
              <img 
                src={PROFILE_IMAGE} 
                alt="Ahmed Mohamed Abdel Rahim profile" 
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width="360"
                height="450"
                className="w-full h-full object-cover brightness-95 contrast-[1.01] transition-all duration-[1.2s] ease-[0.16,1,0.3,1] group-hover/image:scale-[1.04] group-hover/image:brightness-100"
              />
              {/* Delicate ambient overlay that lifts on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover/image:opacity-20 transition-opacity duration-700 pointer-events-none" />

              {/* Corner registration ticks — survey-plate framing on the photo itself */}
              <div className="absolute top-4 left-4 w-3.5 h-3.5 border-t border-l border-emerald-400/40 pointer-events-none group-hover/image:border-emerald-400 transition-colors duration-500" />
              <div className="absolute top-4 right-4 w-3.5 h-3.5 border-t border-r border-emerald-400/40 pointer-events-none group-hover/image:border-emerald-400 transition-colors duration-500" />
              <div className="absolute bottom-4 left-4 w-3.5 h-3.5 border-b border-l border-emerald-400/40 pointer-events-none group-hover/image:border-emerald-400 transition-colors duration-500" />
              <div className="absolute bottom-4 right-4 w-3.5 h-3.5 border-b border-r border-emerald-400/40 pointer-events-none group-hover/image:border-emerald-400 transition-colors duration-500" />

              {/* Faint crosshair overlay */}
              <div className="absolute top-1/2 left-4 right-4 h-px bg-white/[0.03] pointer-events-none" />
              <div className="absolute left-1/2 top-4 bottom-4 w-px bg-white/[0.03] pointer-events-none" />
            </div>
          ) : (
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[340px] xl:max-w-[360px] aspect-[4/5] lg:aspect-auto lg:h-full flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.01] p-4 text-center group/placeholder">
              <div className="relative flex items-center justify-center w-20 h-20 mb-4">
                 <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping duration-[3000ms]" />
                <div className="absolute inset-2 rounded-full border border-dashed border-emerald-500/30 animate-[spin_20s_infinite_linear]" />
                <div className="absolute inset-4 rounded-full bg-emerald-950/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover/placeholder:text-emerald-300 transition-colors">
                  <User size={28} className="group-hover/placeholder:scale-105 transition-transform duration-300" />
                </div>
              </div>
              <div className="relative z-10 px-2">
                <h3 className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase mb-1.5">Profile Image Placeholder</h3>
                <p className="text-[11px] text-white/70 leading-relaxed max-w-[200px] mx-auto font-sans mb-2">
                  Add your photo here by placing a file inside public directory and setting <code className="text-emerald-300 font-mono bg-white/5 px-1 py-0.5 rounded text-[10px]">PROFILE_IMAGE</code> in <code className="text-white/85">About.tsx</code>.
                </p>
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20 text-[9px] font-mono uppercase tracking-wider text-emerald-400/80 animate-pulse">
                <Camera size={10} />
                <span>Upload Ready</span>
              </div>
            </div>
          )}
        </motion.div>

        {/* RIGHT: Identity header + Bio (now the lead content, not competing with a 9-card grid) */}
        <motion.div 
          variants={itemVariants} 
          className="lg:col-span-8 xl:col-span-8 flex flex-col gap-5 w-full"
        >
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h3 className="text-lg sm:text-2xl font-sans font-bold text-white tracking-tight flex items-center gap-2.5">
              <span className="whitespace-normal sm:whitespace-nowrap">Ahmed Mohamed Abdel Rahim</span>
            </h3>
            <span className="font-mono text-[10px] tracking-widest text-emerald-400/70 uppercase pl-1">
              · GIS Analyst &amp; Cartographer
            </span>
          </div>

          {/* Core Introduction highlight */}
          <div className="relative pl-4 sm:pl-5 border-l-2 border-emerald-400/80 bg-gradient-to-r from-emerald-500/[0.02] to-transparent py-1 rounded-r-xl">
            <p className="text-sm sm:text-base text-white/95 leading-relaxed font-sans font-light">
              <strong className="text-emerald-300 font-semibold drop-shadow-[0_0_8px_rgba(110,231,183,0.1)]">GIS Analyst, Cartographer, and Web Mapping Developer with 7+ years of experience</strong> — delivering geospatial solutions across Egyptian government ministries and Saudi government and private-sector clients, and a registered member of the Saudi Council of Engineers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-t border-white/5 pt-4">
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans font-light">
              I work end to end: collecting and managing spatial data, building cartographic output in ArcGIS Pro and ArcGIS Online, and automating workflows with Python and ArcPy. On the front end, I bring that same precision to React, TypeScript, and Tailwind CSS — building interfaces as carefully composed as the maps they sit beside.
            </p>
            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans font-light">
              Recent work spans multi-ministry asset inventory programs, large-scale field data collection, multiuser geodatabase management, and GeoAI-driven image classification and spatial modeling — backed by 13 Esri instructor-led certifications, always looking for where emerging tech can sharpen a geospatial workflow or a web experience.
            </p>
          </div>

          {/* MOBILE ONLY: Profile Image (inserted immediately under the text paragraphs, hidden on lg screens) */}
          <div className="lg:hidden flex justify-center w-full my-4">
            {PROFILE_IMAGE ? (
              <div 
                data-cursor="profile"
                data-cursor-title="Ahmed Mohamed"
                data-cursor-details="GIS & DEV"
                className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-[1.5rem] overflow-hidden group/image shadow-2xl border border-white/5 bg-neutral-900"
              >
                <img 
                  src={PROFILE_IMAGE} 
                  alt="Ahmed Mohamed Abdel Rahim profile" 
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width="360"
                  height="450"
                  className="w-full h-full object-cover brightness-95 contrast-[1.01] transition-all duration-[1.2s] ease-[0.16,1,0.3,1] group-hover/image:scale-[1.04] group-hover/image:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-60 group-hover/image:opacity-20 transition-opacity duration-700 pointer-events-none" />

                {/* Corner registration ticks */}
                <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-emerald-400/40 pointer-events-none" />
                <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-emerald-400/40 pointer-events-none" />
                <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-emerald-400/40 pointer-events-none" />
                <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-emerald-400/40 pointer-events-none" />
              </div>
            ) : (
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] flex flex-col items-center justify-center rounded-[1.5rem] border border-dashed border-white/10 bg-white/[0.01] p-4 text-center group/placeholder">
                <div className="relative flex items-center justify-center w-20 h-20 mb-4">
                  <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-ping duration-[3000ms]" />
                  <div className="absolute inset-2 rounded-full border border-dashed border-emerald-500/30 animate-[spin_20s_infinite_linear]" />
                  <div className="absolute inset-4 rounded-full bg-emerald-950/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <User size={28} />
                  </div>
                </div>
                <div className="relative z-10 px-2">
                  <h3 className="text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">Profile Image Placeholder</h3>
                </div>
              </div>
            )}
          </div>

          {/* Personnel Registry — High-density, beautifully crafted cartographic-inspired cards */}
          <div className="mt-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span className="text-[9.5px] font-mono tracking-[0.25em] text-emerald-400/80 uppercase font-semibold">
                Personnel Information
              </span>
              <div className="h-px flex-1 bg-gradient-to-r from-emerald-500/15 via-white/5 to-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {professionalFacts.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="liquid-glass px-4 py-3.5 sm:py-4 rounded-xl transition-all duration-300 flex items-center gap-3.5 group/fact shadow-lg hover:bg-white/[0.03] hover:border-emerald-500/15"
                >
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover/fact:scale-110 group-hover/fact:bg-emerald-500/20 group-hover/fact:text-emerald-300 transition-all duration-300">
                    <Icon size={14} className="sm:size-[15px]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[8.5px] sm:text-[9.5px] text-white/50 uppercase tracking-wider block font-mono mb-0.5 group-hover/fact:text-emerald-400/80 transition-colors">
                      {label}
                    </span>
                    <span className="text-[11px] min-[360px]:text-xs sm:text-sm font-medium text-white/95 leading-normal block select-all group-hover/fact:text-emerald-300 transition-colors">
                      {value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* CONTACT ROW — kept separate from professional facts since it's reference info, not identity */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 w-full mt-2">
        <div className="liquid-glass px-4 py-3.5 sm:py-4 rounded-xl transition-all duration-300 flex items-center gap-3.5 group/item shadow-lg hover:bg-white/[0.03] hover:border-emerald-500/15">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover/item:scale-110 group-hover/item:bg-emerald-500/20 group-hover/item:text-emerald-300 transition-all duration-300">
            <Mail size={14} className="sm:size-[15px]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[8.5px] sm:text-[9.5px] text-white/50 uppercase tracking-wider block font-mono mb-0.5">Email</span>
            <a
              href="mailto:ahmedmohamed24997@gmail.com"
              className="text-[11px] min-[360px]:text-xs sm:text-sm font-medium text-white/95 hover:text-emerald-300 transition-colors block select-all break-all"
            >
              ahmedmohamed24997@gmail.com
            </a>
          </div>
        </div>

        <div className="liquid-glass px-4 py-3.5 sm:py-4 rounded-xl transition-all duration-300 flex items-center gap-3.5 group/item shadow-lg hover:bg-white/[0.03] hover:border-emerald-500/15">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 group-hover/item:scale-110 group-hover/item:bg-emerald-500/20 group-hover/item:text-emerald-300 transition-all duration-300">
            <Phone size={14} className="sm:size-[15px]" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[8.5px] sm:text-[9.5px] text-white/50 uppercase tracking-wider block font-mono mb-0.5">Phone</span>
            <span className="text-[11px] min-[360px]:text-xs sm:text-sm font-medium text-white/95 block break-words">
              +966 53 982 6756 &nbsp;|&nbsp; +966 58 020 5720
            </span>
          </div>
        </div>
      </motion.div>

      {/* Metrics — unified glass card; figures aligned with the bio (7+ years, not 6) */}
      <motion.div 
        variants={itemVariants} 
        className="w-full p-5 sm:p-7 relative overflow-hidden mt-3 group/metrics hover:border-emerald-500/10 transition-colors duration-300"
      >
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent" />
        
        {/* Subtle grid pattern background on metrics */}
        <div 
          className="absolute inset-0 opacity-[0.01] group-hover/metrics:opacity-[0.02] transition-opacity duration-300 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '16px 16px'
          }}
        />

        <div className="grid grid-cols-3 gap-2 sm:gap-6 divide-x divide-white/5 relative z-10">
          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-space font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80 tracking-tight">
              <AnimatedCounter value={7} suffix="+" />
            </span>
            <span className="text-[8px] min-[360px]:text-[9.5px] sm:text-xs text-white/50 uppercase tracking-widest font-space mt-2 font-medium">Years Exp</span>
          </div>
          
          <div className="flex flex-col items-center justify-center text-center px-1 sm:px-4">
            <span className="text-2xl sm:text-4xl md:text-5xl font-space font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-emerald-400 to-teal-400 tracking-tight drop-shadow-[0_0_15px_rgba(52,211,153,0.15)]">
              <AnimatedCounter value={50} suffix="+" />
            </span>
            <span className="text-[8px] min-[360px]:text-[9.5px] sm:text-xs text-white/50 uppercase tracking-widest font-space mt-2 font-medium">Projects Done</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <span className="text-2xl sm:text-4xl md:text-5xl font-space font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/80 tracking-tight">
              <AnimatedCounter value={100} suffix="+" />
            </span>
            <span className="text-[8px] min-[360px]:text-[9.5px] sm:text-xs text-white/50 uppercase tracking-widest font-space mt-2 font-medium">Maps Crafted</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
