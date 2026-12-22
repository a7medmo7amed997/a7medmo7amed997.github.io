import React from 'react';
import { motion } from 'motion/react';
import SectionHeader from './SectionHeader';
import { 
  Sparkles, 
  Brain, 
  Code, 
  Calendar, 
  MessageSquare, 
  Heart, 
  Lightbulb, 
  RefreshCw, 
  CheckSquare, 
  BookOpen, 
  PenTool,
  Layers,
  Terminal,
  FileCode,
  Settings
} from 'lucide-react';

type SkillGroup = {
  label: string;
  skills: string[];
};

const technicalGroups: SkillGroup[] = [
  {
    label: "gisPlatforms",
    skills: [
      "ArcGIS Pro", "ArcGIS Online", "ArcGIS Experience Builder", "ArcGIS Dashboard",
      "ArcGIS Story Maps", "ArcGIS Web AppBuilder", "ArcGIS Vector Tile Style Editor",
      "ArcGIS Workforce", "ArcGIS Survey123", "ArcGIS QuickCapture", "ArcGIS Field Maps",
      "ArcGIS Image Analyst", "ModelBuilder", "Enterprise Geodatabases", "QGIS",
    ],
  },
  {
    label: "imageryCadGeoAI",
    skills: [
      "GeoAI & Remote Sensing", "Google Earth Engine", "Global Mapper", "Google Earth Pro",
      "AutoCAD", "Terra Incognita", "SAS Planet", "Adobe Photoshop",
      "Microsoft Office Suite (Excel, Word, PowerPoint, Access, Outlook)",
    ],
  },
  {
    label: "development",
    skills: [
      "Python", "ArcPy", "JavaScript", "TypeScript", "React", "HTML5", "CSS3",
      "Tailwind CSS", "Bootstrap", "Responsive UI/UX",
    ],
  },
];

const softSkillsWithIcons = [
  { name: "Creativity", icon: Sparkles, color: "text-amber-400", glow: "hover:border-amber-500/30 hover:bg-amber-500/5 hover:shadow-[0_0_15px_rgba(245,158,11,0.1)]" },
  { name: "Creative Design", icon: PenTool, color: "text-emerald-400", glow: "hover:border-emerald-500/30 hover:bg-emerald-500/5 hover:shadow-[0_0_15px_rgba(16,185,129,0.1)]" },
  { name: "Self-Learning", icon: BookOpen, color: "text-sky-400", glow: "hover:border-sky-500/30 hover:bg-sky-500/5 hover:shadow-[0_0_15px_rgba(14,165,233,0.1)]" },
  { name: "Researcher & Thinker", icon: Brain, color: "text-pink-400", glow: "hover:border-pink-500/30 hover:bg-pink-500/5 hover:shadow-[0_0_15px_rgba(236,72,153,0.1)]" },
  { name: "Confidence & Critical Thinking", icon: Lightbulb, color: "text-yellow-400", glow: "hover:border-yellow-500/30 hover:bg-yellow-500/5 hover:shadow-[0_0_15px_rgba(234,179,8,0.1)]" },
  { name: "Development", icon: Code, color: "text-teal-400", glow: "hover:border-teal-500/30 hover:bg-teal-500/5 hover:shadow-[0_0_15px_rgba(20,184,166,0.1)]" },
  { name: "Multitasking", icon: Layers, color: "text-violet-400", glow: "hover:border-violet-500/30 hover:bg-violet-500/5 hover:shadow-[0_0_15px_rgba(139,92,246,0.1)]" },
  { name: "Scheduling", icon: Calendar, color: "text-rose-400", glow: "hover:border-rose-500/30 hover:bg-rose-500/5 hover:shadow-[0_0_15px_rgba(244,63,94,0.1)]" },
  { name: "Problem Solving & Flexibility", icon: RefreshCw, color: "text-indigo-400", glow: "hover:border-indigo-500/30 hover:bg-indigo-500/5 hover:shadow-[0_0_15px_rgba(99,102,241,0.1)]" },
  { name: "Time Management & Organization", icon: CheckSquare, color: "text-orange-400", glow: "hover:border-orange-500/30 hover:bg-orange-500/5 hover:shadow-[0_0_15px_rgba(249,115,22,0.1)]" },
  { name: "Teamwork & Communication", icon: MessageSquare, color: "text-cyan-400", glow: "hover:border-cyan-500/30 hover:bg-cyan-500/5 hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]" },
  { name: "Honesty & Motivation", icon: Heart, color: "text-red-400", glow: "hover:border-red-500/30 hover:bg-red-500/5 hover:shadow-[0_0_15px_rgba(239,68,68,0.1)]" },
];

export default function Skills() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const row1 = softSkillsWithIcons.slice(0, 6);
  const row2 = softSkillsWithIcons.slice(6);

  // Helper to construct line numbers with formatting for each group
  const getGroupCodeLines = (group: SkillGroup) => {
    let lineNum = 1;
    const lines = [
      { type: 'syntax', text: ` ${group.label} = [`, line: lineNum++ },
    ];
    group.skills.forEach((skill) => {
      lines.push({
        type: 'value',
        text: `  "${skill}",`,
        line: lineNum++
      });
    });
    lines.push({ type: 'syntax', text: '];', line: lineNum++ });
    return lines;
  };

  return (
    <div id="skills" className="py-8 sm:py-12 lg:py-16 flex flex-col gap-6 lg:gap-8 scroll-mt-28 w-full">

      {/* Technical Skills Card */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-35px" }}
        className="lg:p-10 flex flex-col relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-45" />

        <SectionHeader
          titleText="Technical"
          titleAccent="Skills"
          subtitle="My Expertise & Tech Stack"
          className="mb-12 relative z-10"
        />

        {/* Single unified IDE terminal */}
        <div className="liquid-glass rounded-2xl overflow-hidden border border-white/10 relative z-10 shadow-2xl flex flex-col w-full hover:border-emerald-500/10 hover:shadow-[0_0_40px_rgba(16,185,129,0.03)] transition-all duration-300">
          
          {/* Main IDE Window header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <span className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            
            {/* Unified document title */}
            <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3.5 py-1 rounded-md">
              <FileCode size={12} className="text-emerald-400" />
              <span className="text-[11px] font-mono font-medium text-white/80">developerProfile.config.ts</span>
            </div>

            <div className="flex items-center text-white/30 gap-1.5">
              <Settings size={12} className="animate-spin-slow" />
            </div>
          </div>

          {/* Code Window body with 3 columns side-by-side */}
          <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/10 bg-black/25 backdrop-blur-md">
            {technicalGroups.map((group) => {
              const lines = getGroupCodeLines(group);
              return (
                <div key={group.label} className="p-4 sm:p-5 overflow-x-auto flex flex-col h-full hover:bg-white/[0.01] transition-colors duration-200">
                  {/* Miniature sub-tab file tag for context */}
                  <div className="flex items-center gap-1.5 mb-3 text-[10px] font-mono text-white/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    <span>{group.label}.ts</span>
                  </div>

                  {/* Code Block */}
                  <div className="font-mono text-[11px] sm:text-xs leading-relaxed select-text flex flex-col gap-0.5">
                    {lines.map((lineObj) => {
                      let colorClass = "text-white/90";
                      if (lineObj.type === 'comment') {
                        colorClass = "text-emerald-500/60 italic";
                      } else if (lineObj.type === 'key') {
                        colorClass = "text-teal-400 font-semibold";
                      } else if (lineObj.type === 'value') {
                        colorClass = "text-emerald-300";
                      } else if (lineObj.type === 'syntax') {
                        colorClass = "text-white/70";
                      }

                      return (
                        <div
                          key={lineObj.line}
                          className="flex items-start group hover:bg-white/[0.03] -mx-4 px-4 py-0.5 rounded transition-colors duration-150"
                        >
                          {/* Gutter line number */}
                          <span className="text-white/30 group-hover:text-white/60 select-none w-6 text-right pr-2.5 shrink-0 font-light border-r border-white/5 mr-3">
                            {lineObj.line}
                          </span>
                          
                          {/* Main Code Line */}
                          <span className={`${colorClass} whitespace-pre-wrap break-words`}>
                            {lineObj.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Unified Terminal Footer Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/10 bg-black/35 text-[10px] font-mono text-white/65 select-none">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-emerald-400/80">
                <Terminal size={10} />
                <span>workspace: main</span>
              </span>
              <span>UTF-8</span>
            </div>
            <div className="flex items-center gap-3">
              <span>TypeScript</span>
              <span>3 Panes Active</span>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Soft Skills Card */}
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-35px" }}
        className=" lg:p-10 flex flex-col relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-20" />

        <SectionHeader
          titleText="Soft"
          titleAccent="Skills"
          subtitle="Interpersonal Strengths"
          className="mb-12 relative z-10"
        />

        {/* Dual Marquees for complex tech-dashboard look */}
        <div className="flex flex-col gap-4 relative z-10 w-full overflow-hidden py-2">
          
          {/* Row 1 - scrolling left */}
          <div className="relative overflow-hidden w-full py-1">
            {/* edge fade masks */}
            <div className="absolute left-0 top-0 h-full w-12 sm:w-20 bg-gradient-to-r from-[#030608]/90 via-[#030608]/40 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-12 sm:w-20 bg-gradient-to-l from-[#030608]/90 via-[#030608]/40 to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4 w-max"
              style={{ willChange: 'transform' }}
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 24, ease: "linear", repeat: Infinity }}
            >
              {/* Triple-wrap to avoid gaps on massive viewport sizes */}
              {[...row1, ...row1, ...row1].map((skill, idx) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={idx}
                    className={`liquid-glass border border-white/5 px-4 py-3 rounded-2xl text-xs text-white/90 font-medium whitespace-nowrap shrink-0 flex items-center gap-3 transition-all duration-300 ${skill.glow}`}
                  >
                    <div className={`w-5 h-5 rounded-lg bg-white/5 flex items-center justify-center ${skill.color}`}>
                      <IconComponent size={12} />
                    </div>
                    <span className="font-sans font-light tracking-wide">{skill.name}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Row 2 - scrolling right */}
          <div className="relative overflow-hidden w-full py-1">
            {/* edge fade masks */}
            <div className="absolute left-0 top-0 h-full w-12 sm:w-20 bg-gradient-to-r from-[#030608]/90 via-[#030608]/40 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-12 sm:w-20 bg-gradient-to-l from-[#030608]/90 via-[#030608]/40 to-transparent z-10 pointer-events-none" />

            <motion.div
              className="flex gap-4 w-max"
              style={{ willChange: 'transform' }}
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 26, ease: "linear", repeat: Infinity }}
            >
              {[...row2, ...row2, ...row2].map((skill, idx) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={idx}
                    className={`liquid-glass border border-white/5 px-4 py-3 rounded-2xl text-xs text-white/90 font-medium whitespace-nowrap shrink-0 flex items-center gap-3 transition-all duration-300 ${skill.glow}`}
                  >
                    <div className={`w-5 h-5 rounded-lg bg-white/5 flex items-center justify-center ${skill.color}`}>
                      <IconComponent size={12} />
                    </div>
                    <span className="font-sans font-light tracking-wide">{skill.name}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

        </div>
      </motion.div>

    </div>
  );
}
