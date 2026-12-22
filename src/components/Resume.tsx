import { useState, type ReactNode } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  Calendar, MapPin, FileText, Award, ExternalLink, GraduationCap, BookOpen,
  Compass, Briefcase, Map, Globe, Layers, CheckCircle, ChevronDown,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

/* ───────────────────────── DATA ───────────────────────── */

const iconMap: Record<string, any> = { Map, Globe, Layers, Compass, BookOpen };

const education = [
  {
    period: "September 2015 - May 2019",
    degree: "Bachelor of Arts, Department of Geography",
    institution: "Cairo University",
    tags: ["Geography", "Geospatial Analysis", "Cartographic Science"],
    coursework: [
      { name: "Cartography & Map Design", icon: "Map", desc: "Principles of master-level thematic cartography, symbology, and visual hierarchy." },
      { name: "Remote Sensing", icon: "Globe", desc: "Satellite image interpretation, spectral signatures, and land cover classification." },
      { name: "Geographic Information Systems", icon: "Layers", desc: "Spatial modeling, geodatabase schema design, and analytical spatial workflows." },
      { name: "Spatial Statistics", icon: "Compass", desc: "Clustering analysis, spatial autocorrelation, and geostatistical modeling." },
      { name: "Urban & Regional Planning", icon: "BookOpen", desc: "Demographic modeling, spatial distribution, and regional infrastructural planning." },
    ],
  },
];

const experience = [
  {
    period: "July 2024 - Present",
    role: "GIS Analyst & Cartographer",
    company: "Alqotr Company",
    active: true,
    tags: ["ArcGIS Online", "GeoAI", "Python", "ModelBuilder", "Machine Learning", "Spatial Analysis", "Geodatabases", "Web Mapping"],
    bullets: [
      "Design and produce high-quality thematic maps, cartographic products, and data visualizations for executive and technical stakeholders.",
      "Administer the organization's ArcGIS Online platform — managing hosted layers, web maps, dashboards, Story Maps, and Experience Builder applications serving internal and client-facing audiences.",
      "Automate geospatial workflows using Python, ModelBuilder, and ArcPy to reduce manual effort and improve processing efficiency.",
      "Perform spatial analysis, geoprocessing, and data management to support planning and decision-making.",
      "Design and maintain geospatial databases and schemas with a focus on data integrity and long-term usability.",
      "Develop interactive mapping applications and dashboards to surface spatial insights for diverse stakeholders.",
      "Apply GeoAI techniques (deep learning object detection, image classification, feature extraction) using ArcGIS Image Analyst to produce actionable spatial intelligence from satellite and aerial imagery.",
      "Produce technical reports, spatial summaries, and cartographic deliverables aligned to project requirements.",
      "Deliver technical support, consultation, and training on GIS applications, web mapping, data management, and GeoAI solutions.",
      "Design and lead professional training programs in GIS, cartography, ArcGIS, and GeoAI — including scientific documentation, course materials, and hands-on learning exercises.",
    ],
  },
  {
    period: "2021 - July 2024",
    role: "Senior GIS Analyst",
    company: "The Technical Secretariat for the Governance of State Assets",
    active: false,
    tags: ["Project Management", "Asset Inventory", "Quality Control", "GPS Surveying", "Network Analysis", "CAD Integration"],
    bullets: [
      "Led asset inventory projects across 4 government ministries — Ministry of Awqaf, Ministry of Planning & Economic Development, Ministry of Trade & Industry, and Ministry of Education — delivering QA-verified geospatial datasets covering thousands of state-owned properties.",
      "Served as Project Manager for field data collection campaigns: coordinated survey teams, ensured GPS accuracy, and validated data against the Egyptian Real Estate Cadastre System.",
      "Designed and executed spatial analysis and geoprocessing workflows to surface actionable insights for ministry decision-makers; produced technical reports and cartographic deliverables on project timelines.",
      "Conducted systematic QA/QC reviews across all geospatial data products, ensuring accuracy and compliance standards were met before delivery to government clients.",
    ],
  },
  {
    period: "2018 - 2019",
    role: "GIS Specialist",
    company: "GEO House (Prof/ Atef Moatamed Office)",
    active: false,
    tags: ["Georeferencing", "Data Creation", "Satellite Imagery", "Legacy Datasets"],
    bullets: [
      "Managed and updated GIS datasets, performed spatial analyses, georeferenced historical maps, and acquired recent satellite imagery to support academic and applied research projects.",
    ],
  },
  {
    period: "2016 - 2018",
    role: "Surveyor",
    company: "ORASCOM Construction",
    active: false,
    tags: ["Surveying Work", "Level Station", "Total Station", "Infrastructure"],
    bullets: [
      "Operated total station and leveling equipment on major construction projects in Egypt's New Administrative Capital — including Mansoura Project, Al Opera Project, and the Ministries Council Building.",
    ],
  },
];

// Each delivery format gets its own hue so the list can be scanned at a glance.
const courseTypeMeta: Record<string, { short: string; style: string }> = {
  "Instructor-led Course":             { short: "In-person",   style: "bg-emerald-500/10 text-emerald-300 border-emerald-500/25" },
  "Instructor-led Live Online Course": { short: "Live online", style: "bg-sky-500/10 text-sky-300 border-sky-500/25" },
  "Online Web course":                 { short: "Self-paced",  style: "bg-amber-500/10 text-amber-300 border-amber-500/25" },
  "MOOC Course":                       { short: "MOOC",        style: "bg-violet-500/10 text-violet-300 border-violet-500/25" },
  "Professional Membership":           { short: "Membership",  style: "bg-rose-500/10 text-rose-300 border-rose-500/25" },
};

const courseGroups = [
  {
    label: "Professional Memberships & Licensure",
    courses: [
      { name: "Saudi Council of Engineers (SCE) Membership", inst: "Professional Membership – Specialist, Geographic Information Systems (GIS)", date: "Valid until April 2027", type: "Professional Membership" },
    ],
  },
  {
    label: "Esri Core Workflows",
    courses: [
      { name: "Introduction to GIS Using ArcGIS", inst: "Esri North Africa Training Center – New Cairo", date: "August 2023", type: "Instructor-led Course" },
      { name: "ArcGIS Pro: Essential Workflows", inst: "Esri North Africa Training Center – New Cairo", date: "September 2023", type: "Instructor-led Course" },
      { name: "Creating and Editing Data in ArcGIS Pro", inst: "Esri North Africa Training Center – New Cairo", date: "September 2023", type: "Instructor-led Course" },
      { name: "Managing Geospatial Data in ArcGIS", inst: "Esri North Africa Training Center – New Cairo", date: "September 2023", type: "Instructor-led Course" },
      { name: "Creating Maps and Visualizations with ArcGIS", inst: "Esri North Africa Training Center – New Cairo", date: "November 2023", type: "Instructor-led Course" },
    ],
  },
  {
    label: "Esri Specialized GIS",
    courses: [
      { name: "Field Data Collection and Management Using ArcGIS", inst: "Esri North Africa Training Center – New Cairo", date: "October 2023", type: "Instructor-led Course" },
      { name: "Introducing Data Reviewer for Data Quality", inst: "Esri North Africa Training Center – New Cairo", date: "October 2023", type: "Instructor-led Course" },
      { name: "Introduction to Esri Story Maps", inst: "Esri North Africa Training Center – New Cairo", date: "October 2023", type: "Instructor-led Course" },
      { name: "Working with ArcGIS Network Analysis", inst: "Esri North Africa Training Center – New Cairo", date: "November 2023", type: "Instructor-led Course" },
      { name: "Imagery Analysis in ArcGIS Pro", inst: "Esri North Africa Training Center – New Cairo", date: "November 2023", type: "Instructor-led Course" },
      { name: "Spatial Analysis with ArcGIS Pro", inst: "Esri North Africa Training Center – New Cairo", date: "December 2023", type: "Instructor-led Course" },
      { name: "Deploying and Maintaining a Multiuser Geodatabase", inst: "Esri North Africa Training Center – New Cairo", date: "February 2024", type: "Instructor-led Course" },
      { name: "Implementing Versioned Workflows in a Multiuser Geodatabase", inst: "Esri North Africa Training Center – New Cairo", date: "February 2024", type: "Instructor-led Course" },
      { name: "Going Places with Spatial Analysis", inst: "Esri Training", date: "March 2024", type: "MOOC Course" },
      { name: "Cartography", inst: "Esri Training", date: "May 2024", type: "MOOC Course" },
    ],
  },
  {
    label: "Programming & Development",
    courses: [
      { name: "Frontend Web Development", inst: "Route Academy-IT-Training Center", date: "2025 – Present", type: "Instructor-led Live Online Course" },
      { name: "Python for Everyone", inst: "Esri Training", date: "February 2024", type: "Online Web course" },
      { name: "Python Scripting: Modifying Layer Properties", inst: "Esri Training", date: "February 2024", type: "Online Web course" },
      { name: "Python Programming Basics", inst: "Mahara Tech, Information Technology Institute Platform (ITI)", date: "March 2024", type: "MOOC Course" },
    ],
  },
  {
    label: "General IT",
    courses: [
      { name: "ICDL Certificate", inst: "Ministry of Communications and Information Technology", date: "March 2018", type: "Instructor-led Course" },
    ],
  },
];

/* ───────────────────────── SHARED BITS ───────────────────────── */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950";

const sectionVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

/** Smooth height collapse without measuring (grid-rows trick). Hidden content leaves the tab order. */
function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 invisible"
      }`}
    >
      <div className="overflow-hidden min-h-0">{children}</div>
    </div>
  );
}

/* ───────────────────────── EXPERIENCE ITEM ───────────────────────── */

const BULLET_PREVIEW = 3;
const TAG_PREVIEW = 5;

function ExperienceItem({ item, isLast }: { item: (typeof experience)[number]; isLast: boolean; key?: string }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = item.bullets.length > BULLET_PREVIEW;
  const visibleBullets = expanded || !hasMore ? item.bullets : item.bullets.slice(0, BULLET_PREVIEW);
  const hiddenCount = item.bullets.length - BULLET_PREVIEW;
  const visibleTags = expanded ? item.tags : item.tags.slice(0, TAG_PREVIEW);

  return (
    <li className="relative grid grid-cols-[1.25rem_1fr] md:grid-cols-[13rem_1.25rem_1fr] gap-x-3 md:gap-x-5">
      {/* Date column — on mobile it moves above the title inside the content column */}
      <div className="hidden md:flex flex-col items-end gap-1.5 pt-0.5 text-right">
        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400/90 tabular-nums">
          <Calendar className="w-3.5 h-3.5" aria-hidden />
          {item.period}
        </span>
        {item.active && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
            Current role
          </span>
        )}
      </div>

      {/* Rail + node */}
      <div className="relative flex justify-center" aria-hidden>
        {!isLast && <span className="absolute top-4 bottom-[-2rem] w-px bg-gradient-to-b from-emerald-500/30 via-white/10 to-white/0" />}
        <span
          className={`relative mt-1.5 h-3 w-3 rounded-full border-2 ${
            item.active
              ? "border-emerald-400 bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]"
              : "border-white/30 bg-neutral-950"
          }`}
        />
      </div>

      {/* Content */}
      <div className="pb-9 min-w-0">
        <div className="md:hidden mb-1.5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-400/90 tabular-nums">
            <Calendar className="w-3.5 h-3.5" aria-hidden />
            {item.period}
          </span>
          {item.active && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[11px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse motion-reduce:animate-none" />
              Current role
            </span>
          )}
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug">{item.role}</h3>
        <p className="mt-0.5 text-sm text-white/55 font-serif italic">{item.company}</p>

        <ul className="mt-4 space-y-2.5">
          {visibleBullets.map((b, i) => (
            <li key={i} className="flex gap-2.5 text-[13.5px] sm:text-sm leading-relaxed text-white/75 max-w-[68ch]">
              <span className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-emerald-400/70" aria-hidden />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {hasMore && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className={`mt-3 inline-flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 -ml-3 text-sm font-medium text-emerald-300 hover:text-emerald-200 hover:bg-emerald-500/10 transition-colors ${focusRing}`}
          >
            {expanded ? "Show less" : `Show ${hiddenCount} more responsibilities`}
            <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} aria-hidden />
          </button>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span key={tag} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] text-white/60">
              {tag}
            </span>
          ))}
          {!expanded && item.tags.length > TAG_PREVIEW && (
            <span className="rounded-md px-2 py-1 text-[11px] text-white/40">+{item.tags.length - TAG_PREVIEW}</span>
          )}
        </div>
      </div>
    </li>
  );
}

/* ───────────────────────── CREDENTIAL GROUP (accordion) ───────────────────────── */

function CredentialGroup({ group, defaultOpen }: { group: (typeof courseGroups)[number]; defaultOpen: boolean; key?: string }) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `panel-${group.label.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className={`flex w-full min-h-[56px] items-center gap-3 px-4 sm:px-5 py-3 text-left hover:bg-white/[0.03] transition-colors ${focusRing} focus-visible:ring-inset focus-visible:ring-offset-0`}
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
          <BookOpen className="h-4 w-4" aria-hidden />
        </span>
        <span className="min-w-0 flex-1 text-sm sm:text-[15px] font-semibold text-white leading-snug">{group.label}</span>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs text-white/55 tabular-nums">
          {group.courses.length}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-white/50 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      <div id={panelId}>
        <Collapse open={open}>
          <ul className="divide-y divide-white/[0.05] border-t border-white/[0.06]">
            {group.courses.map((c) => {
              const meta = courseTypeMeta[c.type];
              return (
                <li key={c.name} className="flex items-start gap-3 px-4 sm:px-5 py-3.5">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400/70" aria-hidden />
                  <div className="min-w-0 flex-1 md:grid md:grid-cols-[1fr_auto] md:items-center md:gap-x-6">
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-[15px] font-medium text-white/90 leading-snug">{c.name}</h4>
                      <p className="mt-0.5 text-xs text-white/45 font-serif italic break-words">{c.inst}</p>
                    </div>
                    <div className="mt-2 md:mt-0 flex flex-wrap items-center gap-2">
                      {meta && (
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${meta.style}`}>{meta.short}</span>
                      )}
                      <span className="inline-flex items-center gap-1.5 text-xs text-white/55 tabular-nums whitespace-nowrap">
                        <Calendar className="h-3.5 w-3.5 text-emerald-400/70" aria-hidden />
                        {c.date}
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Collapse>
      </div>
    </div>
  );
}

/* ───────────────────────── MAIN ───────────────────────── */

export default function Resume() {
  const totalCourses = courseGroups.reduce((sum, g) => sum + g.courses.length, 0);
  const currentRole = experience.find((e) => e.active);

  return (
    <MotionConfig reducedMotion="user">
      <div id="resume" className="relative py-8 sm:py-12 lg:py-16 flex flex-col gap-6 sm:gap-6 max-w-6xl mx-auto px-4 sm:px-6 overflow-hidden rounded-[2rem] shadow-2xl selection:bg-emerald-500/30 scroll-mt-28">
      {/* Decorative Ambient Background Blurs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-[30rem] h-[30rem] bg-teal-500/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      {/* Main Title of Resume Section */}
      <SectionHeader
        titleText="My"
        titleAccent="Resume"
        subtitle="My Qualifications & History"
        className="mb-8 sm:mb-12"
      />

      {/* CV & PDF Portfolios CTA Panel — now carries an identity strip (current role + a
          coordinate-style reference mark) instead of dropping straight into buttons,
          so the panel reads as "here's who I am right now" before "here's where to download" */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-emerald-950/15 via-green-950/40 to-teal-950/15 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          {/* Subtle glow layers */}
          <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />
          <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-teal-500/5 blur-3xl pointer-events-none" />

          {/* Identity strip */}
          {currentRole && (
            <div className="relative flex items-center gap-3 px-4 sm:px-8 pt-5 sm:pt-6 pb-4 border-b border-white/[0.06]">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Compass className="w-4 h-4 animate-[spin_8s_infinite_linear]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm sm:text-base font-medium text-white/95 leading-snug whitespace-normal sm:truncate">
                  {currentRole.role} <span className="text-white/40">·</span> <span className="text-white/60">{currentRole.company}</span>
                </p>
                <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-emerald-400/75 mt-0.5">
                  Currently Active <span className="text-white/30">/</span> Riyadh, Saudi Arabia
                </p>
              </div>
            </div>
          )}

          <div className="relative p-5 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="text-center lg:text-left">
              <h3 className="text-base sm:text-lg lg:text-xl font-display font-medium text-white mb-1 lg:mb-2">
                Need a physical or offline copy?
              </h3>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap gap-2 sm:gap-2.5 w-full sm:w-auto shrink-0 justify-center">
              <a
                href="https://drive.google.com/file/d/1cImMLAujur5RCCz102OPAuJ1qlE6YRaA/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-neutral-950 text-[10px] min-[380px]:text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-[0_4px_15px_rgba(52,211,153,0.3)] hover:shadow-[0_0_25px_rgba(52,211,153,0.65)] hover:ring-1 hover:ring-emerald-400/30"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>View CV</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://drive.google.com/file/d/1AGPz8j3lekAo4NBW4CqBu9BhF7-QxY-l/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/15 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-white text-[10px] min-[380px]:text-xs font-mono tracking-wider uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-[0_0_20px_rgba(52,211,153,0.25)]"
              >
                <Briefcase className="w-3.5 h-3.5 text-emerald-400" />
                <span>Portfolio</span>
                <ExternalLink className="w-3 h-3 text-white/55" />
              </a>
              <a
                href="https://drive.google.com/file/d/1mK9noW6DjTDRVUeodoYUBV0HnPYZQneo/view?usp=drive_link"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white/5 border border-white/15 hover:border-emerald-500/40 hover:bg-emerald-500/5 text-white text-[10px] min-[380px]:text-xs font-mono tracking-wider uppercase transition-all duration-300 hover:scale-[1.03] active:scale-95 hover:shadow-[0_0_20px_rgba(52,211,153,0.25)]"
              >
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>CERTIFICATES</span>
                <ExternalLink className="w-3 h-3 text-white/55" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

        {/* ── Experience ── */}
        <motion.section
          id="resume-experience"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="scroll-mt-40"
        >
          <SectionHeader titleText="Professional" titleAccent="Experience" subtitle="My Career Journey" className="mb-8 sm:mb-12" />
          <ol className="mx-auto max-w-5xl">
            {experience.map((item, idx) => (
              <ExperienceItem key={item.role + item.period} item={item} isLast={idx === experience.length - 1} />
            ))}
          </ol>
        </motion.section>

        {/* ── Education ── */}
        <motion.section
          id="resume-education"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="scroll-mt-40"
        >
          <SectionHeader titleText="Academic" titleAccent="Background" subtitle="Education & Training" className="mb-8 sm:mb-12" />

          {education.map((item) => (
            <article
              key={item.degree}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-950/30 via-neutral-950/40 to-teal-950/20 p-5 sm:p-8"
            >
              {/* Compass-rose accent — desktop only, purely decorative */}
              <svg viewBox="0 0 100 100" className="pointer-events-none absolute right-6 top-6 hidden h-40 w-40 text-emerald-400/15 lg:block" fill="none" stroke="currentColor" strokeWidth="0.5" aria-hidden>
                <circle cx="50" cy="50" r="45" strokeDasharray="2 2" />
                <circle cx="50" cy="50" r="30" />
                <circle cx="50" cy="50" r="15" strokeDasharray="1 3" />
                <line x1="50" y1="5" x2="50" y2="95" />
                <line x1="5" y1="50" x2="95" y2="50" />
                <path d="M 47,5 L 50,0 L 53,5 Z" fill="currentColor" />
              </svg>

              <header className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300">
                    <GraduationCap className="h-6 w-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug tracking-tight">{item.degree}</h3>
                    <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-neutral-300">
                      <MapPin className="h-4 w-4 text-emerald-400" aria-hidden />
                      <span>{item.institution}</span>
                      <span className="text-white/25" aria-hidden>|</span>
                      <span className="text-white/50">Faculty of Arts</span>
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 tabular-nums lg:mr-44">
                  <Calendar className="h-3.5 w-3.5" aria-hidden />
                  {item.period}
                </span>
              </header>

              <p className="relative mt-5 max-w-[70ch] border-l-2 border-emerald-500/30 pl-4 text-sm leading-relaxed text-neutral-300 font-serif italic">
                Cairo University's Department of Geography is recognized as a premier cradle of cartographic and geospatial sciences in the region. The curriculum provides rigorous training in physical geomorphology, systematic GIS modeling, quantitative spatial statistics, and master-level thematic cartographic production.
              </p>

              <h4 className="relative mt-7 mb-3 text-sm font-semibold text-emerald-300">Key coursework</h4>
              <ul className="relative grid grid-cols-1 gap-x-8 md:grid-cols-2">
                {item.coursework.map((c) => {
                  const Icon = iconMap[c.icon] || BookOpen;
                  return (
                    <li key={c.name} className="flex items-start gap-3 border-t border-white/[0.06] py-3.5">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-500/15 bg-emerald-500/[0.07] text-emerald-400">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm sm:text-[15px] font-semibold text-white/95 leading-tight">{c.name}</p>
                        <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-neutral-400">{c.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="relative mt-4 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
                {item.tags.map((t) => (
                  <span key={t} className="rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] px-3 py-1 text-xs text-emerald-300">
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </motion.section>

        {/* ── Credentials ── */}
        <motion.section
          id="resume-credentials"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="scroll-mt-40"
        >
          <SectionHeader
            titleText="Courses &"
            titleAccent="Certifications"
            subtitle={`${totalCourses} Credentials Across ${courseGroups.length} Tracks`}
            className="mb-8 sm:mb-12"
          />
          <div className="mx-auto flex max-w-5xl flex-col gap-3">
            {courseGroups.map((g, i) => (
              <CredentialGroup key={g.label} group={g} defaultOpen={i === 0} />
            ))}
          </div>
        </motion.section>
      </div>
    </MotionConfig>
  );
}