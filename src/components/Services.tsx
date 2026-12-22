import { useState } from 'react';
import {
  Cpu,
  Database,
  Map,
  Briefcase,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import SectionHeader from './SectionHeader';

const corePillars = [
  {
    id: "cartography",
    index: "01",
    title: "Cartography & Dashboards",
    tagline: "Print Maps, Web Maps & Dashboards",
    badge: "Cartography",
    desc: "Publication-ready thematic maps and interactive ArcGIS dashboards and apps that make spatial data easy for decision-makers to read.",
    textAccent: "text-green-400",
    glowAccent: "rgba(74,222,128,0.18)",
    icon: Map,
    capabilities: [
      { name: "Interactive Web GIS App Dev", desc: "Building ArcGIS Experience Builder apps and StoryMaps." },
      { name: "Thematic Cartography", desc: "Choropleth, bivariate, and proportional symbol layouts." },
      { name: "CAD-to-GIS Data Alignments", desc: "Georeferencing legacy maps and aligning architectural plans." },
      { name: "Dashboard Engineering", desc: "ArcGIS Dashboards with live indicators for managers and clients." }
    ]
  },
  {
    id: "geoai",
    index: "02",
    title: "GeoAI & Spatial Intelligence",
    tagline: "Predictive Modeling & Pattern Detection",
    badge: "GeoAI",
    desc: "Using deep learning and spatial statistics in ArcGIS Pro and Image Analyst to detect objects, classify imagery, and find spatial patterns.",
    textAccent: "text-emerald-400",
    glowAccent: "rgba(52,211,153,0.18)",
    icon: Cpu,
    capabilities: [
      { name: "Machine Learning Feature Extraction", desc: "Automating object detection from satellite imagery." },
      { name: "Raster & Imagery Analysis", desc: "Merging, clipping, band combinations, and pixel classification." },
      { name: "Advanced Spatial Statistics", desc: "Clustering, hotspot analysis, and demographic profiling." },
      { name: "Predictive Geospatial Modeling", desc: "Forecasting spatial distribution patterns and trends." }
    ]
  },
  {
    id: "automation",
    index: "03",
    title: "Automation & Database Dev",
    tagline: "Python Scripts & Enterprise Geodatabases",
    badge: "Automation",
    desc: "Replacing repetitive manual work with Python, ArcPy, and ModelBuilder tools, on top of well-designed geodatabases with domains, relationships, and versioning.",
    textAccent: "text-emerald-400",
    glowAccent: "rgba(52,211,153,0.18)",
    icon: Database,
    capabilities: [
      { name: "Python Automation Scripting", desc: "Automating routine map generation, data imports, and exports." },
      { name: "Enterprise Geodatabase Setup", desc: "Structuring multiuser environments with versioned schemas." },
      { name: "ModelBuilder Diagnostics", desc: "Building visual models for batch processing and geometry checks." },
      { name: "Attribute & Relation Design", desc: "Designing schemas, domains, and relationship classes." }
    ]
  },
  {
    id: "governance",
    index: "04",
    title: "Project Management & QC",
    tagline: "Large-Scale Governance & Quality Checks",
    badge: "Government Projects",
    desc: "Managing state-asset inventory projects across four Egyptian ministries: field survey teams, GPS accuracy, and QA/QC with Esri Data Reviewer before delivery.",
    textAccent: "text-green-400",
    glowAccent: "rgba(74,222,128,0.18)",
    icon: Briefcase,
    capabilities: [
      { name: "Inter-Ministry Asset Surveys", desc: "Inventory of thousands of state-owned properties across four ministries." },
      { name: "Esri Data Reviewer QA Rules", desc: "Automating validation tests for topological consistency." },
      { name: "High-Precision GPS Digitization", desc: "Checking field GPS data against accuracy requirements." },
      { name: "Technical Cadastre Reporting", desc: "Technical reports and maps validated against the national cadastre." }
    ]
  }
];

export default function Services() {
  const [activeId, setActiveId] = useState<string>(corePillars[0].id);

  return (
    <section
      id="services"
      className="relative py-8 sm:py-12 lg:py-16 flex flex-col gap-12 scroll-mt-28 overflow-hidden"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] opacity-30 bg-[radial-gradient(ellipse_at_top,rgba(52,211,153,0.15),transparent_70%)] pointer-events-none" />

      {/* Title */}
      <SectionHeader
        titleText="My"
        titleAccent="Services"
        subtitle="What I Can Do For You"
        description="Four areas where I can help a team or project, based on work I have delivered for government bodies and private clients."
        className="mb-6 relative z-10"
      />

      {/* Case-File Accordion */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-4xl mx-auto w-full px-4 relative z-10 flex flex-col border-t border-white/10"
      >
        {corePillars.map((pillar) => {
          const isActive = activeId === pillar.id;
          const Icon = pillar.icon;

          return (
            <div key={pillar.id} className="border-b border-white/10">
              {/* Row Header — always visible */}
              <button
                onClick={() => setActiveId(isActive ? "" : pillar.id)}
                className="group w-full flex items-center gap-5 sm:gap-8 py-6 sm:py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50 focus-visible:rounded-lg"
                aria-expanded={isActive}
              >
                {/* Index Number */}
                <span
                  className={`font-mono text-sm shrink-0 w-7 transition-colors duration-300 ${
                    isActive ? pillar.textAccent : "text-white/30 group-hover:text-white/50"
                  }`}
                >
                  {pillar.index}
                </span>

                {/* Icon — only emphasized when active */}
                <div
                  className={`shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center border transition-all duration-500 ${
                    isActive
                      ? "bg-white/[0.06] border-white/15 scale-100"
                      : "bg-transparent border-white/10 scale-90 opacity-50 group-hover:opacity-80"
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-colors duration-300 ${isActive ? pillar.textAccent : "text-white/50"}`} />
                </div>

                {/* Title + Tagline */}
                <div className="flex-1 min-w-0">
                  <h3
                    className={`text-lg sm:text-2xl font-semibold tracking-tight transition-colors duration-300 truncate sm:whitespace-normal ${
                      isActive ? "text-white" : "text-white/70 group-hover:text-white/90"
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <span
                    className={`hidden sm:block font-mono text-[11px] uppercase tracking-widest mt-1 transition-colors duration-300 ${
                      isActive ? "text-white/60" : "text-white/30"
                    }`}
                  >
                    {pillar.tagline}
                  </span>
                </div>

                {/* Badge — desktop only, active state */}
                <span
                  className={`hidden md:inline-block font-mono text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border shrink-0 transition-all duration-300 ${
                    isActive
                      ? `${pillar.textAccent} border-white/15 bg-white/[0.04] opacity-100`
                      : "opacity-0 border-transparent"
                  }`}
                >
                  {pillar.badge}
                </span>

                {/* Expand Indicator */}
                <Plus
                  className={`w-5 h-5 shrink-0 text-white/40 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive ? "rotate-45 text-white/70" : "group-hover:text-white/60"
                  }`}
                />
              </button>

              {/* Expandable Content */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="relative pb-9 sm:pb-10 pl-7 sm:pl-[4.75rem] pr-2 sm:pr-12">
                      {/* Ambient glow tied to this pillar's accent */}
                      <div
                        className="absolute -left-20 top-0 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-60 mix-blend-screen"
                        style={{ background: `radial-gradient(circle, ${pillar.glowAccent}, transparent 70%)` }}
                      />

                      <p className="text-sm sm:text-base text-white/75 font-light leading-relaxed max-w-2xl mb-7 relative z-10">
                        {pillar.desc}
                      </p>

                      <ul className="flex flex-col gap-4 relative z-10">
                        {pillar.capabilities.map((cap, cIdx) => (
                          <motion.li
                            key={cIdx}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 + cIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                            className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
                          >
                            <span className={`text-sm font-medium ${pillar.textAccent} sm:w-[260px] shrink-0`}>
                              {cap.name}
                            </span>
                            <span className="text-sm text-white/60 font-serif italic leading-relaxed">
                              {cap.desc}
                            </span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}