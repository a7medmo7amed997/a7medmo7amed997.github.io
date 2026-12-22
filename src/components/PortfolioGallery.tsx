import { useState, useEffect, useRef, SyntheticEvent, MouseEvent, TouchEvent } from 'react';
import { createPortal } from 'react-dom';
import {
  Layers,
  Globe,
  Maximize2,
  X,
  Award,
  Map as MapIcon,
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Grid,
  ChevronUp,
  ChevronDown,
  SlidersHorizontal,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import TiltCard from './TiltCard';
import SectionHeader from './SectionHeader';

type ProjectType = "map" | "certificate" | "conference";
type Era = "new" | "old";

interface Project {
  id: string;
  type: ProjectType;
  title: string;
  category: "cartography" | "analysis" | "geoai" | "workflows" | "certification" | "conference";
  era?: Era;
  image: string;
  desc: string;
  software: string[];
  reference?: string;
  scale?: string;
  details: string;
  issuer?: string;
  year?: string;
  link?: string;
  location?: string;
}

type Orientation = "portrait" | "landscape" | "square";

const categories = [
  { id: "all", name: "All Works" },
  { id: "maps", name: "Maps" },
  { id: "certification", name: "Certificates" },
  { id: "conference", name: "Conferences" }
];

// Every image lives in public/portfolio/ as WebP, in three sizes:
//   thumb/  1200 px wide    grid tiles and the flagship tile
//   large/  up to 2800 px   fullscreen viewer
//   full/   original size   "Raw High-Res" button
// `image` below is the file name without folder or extension. To add or
// replace an image, see scripts/make-images.mjs.
const LOCAL = import.meta.env.BASE_URL + "portfolio/";
const thumbOf = (name: string) => `${LOCAL}thumb/${name}.webp`;
const largeOf = (name: string) => `${LOCAL}large/${name}.webp`;
const fullOf = (name: string) => `${LOCAL}full/${name}.webp`;

const STATIC_ORIENTATIONS: Record<string, Orientation> = {
  "crater_lake_1": "portrait",
  "crater_lake_2": "portrait",
  "nile_basin": "portrait",
  "lake_victoria": "portrait",
  "victoria_nile": "portrait",
  "lake_albert": "portrait",
  "bahr_el_jebel": "portrait",
  "bahr_el_ghazal": "portrait",
  "baro_akobo_sobat": "portrait",
  "white_nile": "portrait",
  "blue_nile": "portrait",
  "tekeze_atbara": "portrait",
  "main_nile": "portrait",
  "cert_sce_membership": "landscape",
  "cert_spatial_analysis": "landscape",
  "cert_imagery_analysis": "landscape",
  "cert_network_analysis": "landscape",
  "cert_managing_data": "landscape",
  "cert_creating_editing": "landscape",
  "cert_field_data": "landscape",
  "cert_data_reviewer": "landscape",
  "cert_creating_maps": "landscape",
  "cert_story_maps": "landscape",
  "cert_pro_essential": "landscape",
  "cert_intro_gis": "landscape",
  "cert_going_places": "landscape",
  "cert_python_everyone": "landscape",
  "cert_python_scripting": "landscape",
  "cert_python_iti": "landscape",
  "cert_icdl_1": "landscape",
  "cert_icdl_2": "landscape",
  "cert_gis_general": "landscape",
  "cert_degree": "landscape",
  "conf_esri_ksa_2025_cert": "landscape",
  "conf_esri_ksa_2025_photo": "portrait",
  "conf_esri_mena_2026_cert": "portrait",
  "conf_esri_mena_2026_photo": "square",
  "saudi_topo": "landscape",
  "arctic_atlas": "landscape",
  "restless_earth_other_face": "landscape"
};

function getAspectClass(id: string) {
  if (id === "arctic_atlas" || id === "restless_earth_other_face") return "aspect-[6614/5291]";
  const orientation = STATIC_ORIENTATIONS[id] ?? "landscape";
  if (orientation === "portrait") return "aspect-[1/1.41]";
  if (orientation === "square") return "aspect-[1/1]";
  return "aspect-[1.41/1]";
}

// Reference-counted body scroll lock. Multiple features in this component
// (the mobile filter drawer, the fullscreen lightbox) each want to lock
// background scroll while they're open. If each independently set/restored
// document.body.style.overflow on its own, one closing while the other is
// open — or fast open/close sequences — can permanently strand the body on
// "hidden" with nothing left to clear it, which looks exactly like "the page
// stops rendering after the hero and never scrolls again." A shared counter
// only ever clears the lock once nothing is using it anymore.
let scrollLockCount = 0;
let previousBodyOverflow = "";
function acquireScrollLock() {
  if (scrollLockCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  scrollLockCount += 1;
}
function releaseScrollLock() {
  scrollLockCount = Math.max(0, scrollLockCount - 1);
  if (scrollLockCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
  }
}

const heroProject: Project = {
  id: "saudi_topo",
  type: "map",
  title: "Topographic map of the Kingdom of Saudi Arabia",
  category: "cartography",
  era: "new",
  image: "ksa",
  desc: "Arabic wall map of the Kingdom with contours, spot heights, sea depths, roads, railways and settlements.",
  software: ["ArcGIS Pro", "Adobe Illustrator", "Spatial Analyst"],
  reference: "Lambert Conformal Conic (17° and 33° N), WGS 1984",
  scale: "1:3,000,000",
  details: "Built on the official map of the Kingdom from GEOSA, with OpenStreetMap, Sentinel-2 land cover, OpenTopography elevation and GEBCO bathymetry. Contours are drawn every 200 m with extra lines at 50 and 100 m, and topology rules were used to check the data."
};

const arcticAtlasProject: Project = {
  id: "arctic_atlas",
  type: "map",
  title: "Arctic Atlas",
  category: "cartography",
  era: "new",
  image: "arctic-atlas",
  desc: "The Restless Earth, seen across the Pacific: tectonic plates, earthquakes and volcanoes around the Ring of Fire.",
  software: ["ArcGIS Pro", "Adobe Illustrator"],
  reference: "Hemisphere view centred on 170° W, 20° N",
  details: "Plots 12,849 earthquakes of magnitude 5.5 and above (2000-2025) by depth, and 1,214 Holocene volcanoes, over convergent, divergent and transform plate boundaries. Sources: PB2002 plate model, USGS ComCat, Smithsonian GVP and Natural Earth."
};

const restlessEarthProject: Project = {
  id: "restless_earth_other_face",
  type: "map",
  title: "The Restless Earth: Other Face",
  category: "cartography",
  era: "new",
  image: "the-restless-earth-other-face",
  desc: "Companion to the Pacific view, centred on Eurasia and Africa: plate boundaries, earthquakes and volcanoes from the Rift Valley to Indonesia.",
  software: ["ArcGIS Pro", "Adobe Illustrator"],
  reference: "Hemisphere view centred on 55° E, 25° N",
  details: "Uses the same global plate, earthquake and volcano data as the Pacific view, turned to the other half of the Earth. Inset maps show the plate mosaic, the earthquake belts and the volcanic chains."
};

const projects: Project[] = [
  // ---------- MAPS ----------
  arcticAtlasProject,
  restlessEarthProject,
  { id: "crater_lake_1", type: "map", title: "Crater Lake", category: "cartography", era: "new", image: "crater-lake", desc: "Relief map of the volcanic lake in southern Oregon, with elevation tints, contours and named peaks around the rim.", software: ["ArcGIS Pro"], reference: "WGS 1984", details: "Contours are drawn every 10 m over shaded relief. A section from The Watchman across Wizard Island to Sentinel Rock shows the depth of the caldera." },
  { id: "crater_lake_2", type: "map", title: "Crater Lake, line edition", category: "cartography", era: "new", image: "crater-lake-line", desc: "The same caldera drawn in black contours on white, so that only the water, streams and roads carry colour.", software: ["ArcGIS Pro"], reference: "WGS 1984", details: "A second treatment of the same data: the elevation tints are removed and the 10 m contours alone describe the terrain." },
  { id: "nile_basin", type: "map", title: "The Nile Basin", category: "cartography", era: "new", image: "nile-atlas-00-nile-basin", desc: "Overview plate of the Nile Atlas: the whole basin, 3,071,000 km² across eleven countries, from the lakes of the equator to the Mediterranean.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:6,460,000", details: "Opens a series of eleven plates and introduces the ten sub-basins that follow, one plate each. Shaded relief is combined with a 6,819 km source-to-sea river profile, land cover, population by sub-basin and the monthly rhythm of the flood." },
  { id: "lake_victoria", type: "map", title: "Lake Victoria Basin", category: "cartography", era: "new", image: "nile-atlas-01-lake-victoria", desc: "Plate 1 of the Nile Atlas: the 264,000 km² basin of Africa's largest lake, shared by five countries.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:1,360,000", details: "Follows the water 1,046 km from the farthest springs, down the Kagera and across the lake to Jinja. Includes lake depth, the flow of thirteen inflowing rivers and the water balance of the lake." },
  { id: "victoria_nile", type: "map", title: "Victoria Nile Basin", category: "cartography", era: "new", image: "nile-atlas-02-victoria-nile", desc: "Plate 2 of the Nile Atlas: from Jinja through Lake Kyoga and Murchison Falls to Lake Albert, an 86,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:890,000", details: "Traces a 458 km course that falls 515 m over rapids and a stair of dams, with Mount Elgon, the Kyoga wetlands and the dry plains of Karamoja." },
  { id: "lake_albert", type: "map", title: "Lake Albert Basin", category: "cartography", era: "new", image: "nile-atlas-03-lake-albert", desc: "Plate 3 of the Nile Atlas: Lakes Edward and Albert on the floor of the Albertine Rift, a 79,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:1,380,000", details: "Follows 686 km of water from the Virunga volcanoes and the Rwenzori down the Semliki to Pakwach, with a cross-section of the rift through Margherita Peak (5,109 m)." },
  { id: "bahr_el_jebel", type: "map", title: "Bahr el Jebel Basin", category: "cartography", era: "new", image: "nile-atlas-04-bahr-el-jebel", desc: "Plate 4 of the Nile Atlas: the Mountain Nile from Nimule past Juba and Bor into the Sudd, a 122,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:1,930,000", details: "Maps an 891 km reach from the Fula Rapids to one of the largest wetlands in Africa, and shows how much of the river is lost in the swamps of the Sudd." },
  { id: "bahr_el_ghazal", type: "map", title: "Bahr el Ghazal Basin", category: "cartography", era: "new", image: "nile-atlas-05-bahr-el-ghazal", desc: "Plate 5 of the Nile Atlas: the rivers of western South Sudan, southern Darfur and Kordofan, 613,000 km² in all.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:2,845,000", details: "Shows how one of the largest basins of the Nile loses almost all of its water in swamps before it reaches Lake No, with a cross-section through Jebel Marra." },
  { id: "baro_akobo_sobat", type: "map", title: "Baro-Akobo-Sobat Basin", category: "cartography", era: "new", image: "nile-atlas-06-baro-akobo-sobat", desc: "Plate 6 of the Nile Atlas: from the wet highlands of south-western Ethiopia to the White Nile near Malakal, 214,000 km².", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:1,580,000", details: "Traces a 743 km course that drops 872 m from the highlands to the plains of Gambela, where the Baro meets the Pibor and becomes the Sobat." },
  { id: "white_nile", type: "map", title: "White Nile Basin", category: "cartography", era: "new", image: "nile-atlas-07-white-nile", desc: "Plate 7 of the Nile Atlas: Lake No to Khartoum across a nearly level plain, a 297,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:2,625,000", details: "Follows 1,004 km of river that falls only 28 m, past Malakal, Kosti and Ed Dueim, with the Machar Marshes and the Jebel Aulia Dam." },
  { id: "blue_nile", type: "map", title: "Blue Nile Basin", category: "cartography", era: "new", image: "nile-atlas-08-blue-nile", desc: "Plate 8 of the Nile Atlas: the Abay from Lake Tana through its gorge to Khartoum, a 307,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:2,140,000", details: "Traces a 1,937 km course from the spring at Gish Abay over the Tis Issat falls and past the Renaissance Dam, with a cross-section of the Blue Nile Gorge." },
  { id: "tekeze_atbara", type: "map", title: "Tekeze-Atbara Basin", category: "cartography", era: "new", image: "nile-atlas-09-tekeze-atbara", desc: "Plate 9 of the Nile Atlas: the last tributary the Nile receives, a 204,000 km² basin across Ethiopia, Eritrea and Sudan.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:1,910,000", details: "Follows 1,351 km of river from the highlands near Lalibela, around the Simien Mountains and across the plains of eastern Sudan to the town of Atbara." },
  { id: "main_nile", type: "map", title: "Main Nile Basin", category: "cartography", era: "new", image: "nile-atlas-10-main-nile", desc: "Plate 10 of the Nile Atlas: Khartoum to the Mediterranean across the Sahara, an 885,000 km² basin.", software: ["ArcGIS Pro"], reference: "Lambert Equal-Area, WGS 1984", scale: "1:4,800,000", details: "Covers the great bend, the cataracts of Nubia, Lake Nasser and the green valley of Egypt down to Cairo and the delta, a 3,183 km journey." },

  // ---------- CERTIFICATES ----------
  { id: "cert_sce_membership", type: "certificate", title: "Saudi Council of Engineers (SCE) Membership – Geographic Information Systems Specialist", category: "certification", era: "new", image: "saudi-council-of-engineers-certificate", issuer: "Saudi Council of Engineers", year: "2026", desc: "Professional Membership, Membership Category: Specialist, Specialization: (GIS) (Valid Until: April 2027).", software: ["GIS"], details: "Professional Membership, Membership Category: Specialist, Specialization: (GIS) (Valid Until: April 2027)." },
  { id: "cert_spatial_analysis", type: "certificate", title: "Spatial Analysis with ArcGIS Pro", category: "certification", era: "old", image: "spatial-analysis-with-arcgis-pro", issuer: "Esri North Africa Training Center", year: "2023", desc: "Instructor-led certification covering spatial analysis workflows in ArcGIS Pro.", software: ["ArcGIS Pro"], details: "Completed instructor-led coursework on spatial analysis techniques including buffering, overlay analysis, and geoprocessing in ArcGIS Pro." },
  { id: "cert_imagery_analysis", type: "certificate", title: "Imagery Analysis in ArcGIS Pro", category: "certification", era: "old", image: "imagery-analysis-in-arcgis-pro", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering raster and imagery analysis techniques.", software: ["ArcGIS Pro"], details: "Covered raster processing, classification, and imagery-based analysis workflows within ArcGIS Pro." },
  { id: "cert_network_analysis", type: "certificate", title: "Working with ArcGIS Network Analysis", category: "certification", era: "old", image: "working-with-arcgis-network-analysis", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering network dataset construction and routing analysis.", software: ["ArcGIS Pro", "Network Analyst"], details: "Built network datasets incorporating traffic vectors and computed service area buffers using cost metrics." },
  { id: "cert_managing_data", type: "certificate", title: "Managing Geospatial Data in ArcGIS", category: "certification", era: "old", image: "managing-geospatial-data-in-arcgis", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering relational database schema design and versioning protocols.", software: ["ArcGIS Pro", "ArcSDE"], details: "Covered database domains, subtypes, and relationship classes for multi-user editing environments." },
  { id: "cert_creating_editing", type: "certificate", title: "Creating and Editing Data in ArcGIS Pro", category: "certification", era: "old", image: "creating-and-editing-data-in-arcgis-pro", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering feature creation, editing, and topology rules.", software: ["ArcGIS Pro"], details: "Covered geodatabase feature editing, topology validation, and attribute rule enforcement." },
  { id: "cert_field_data", type: "certificate", title: "Field Data Collection and Management Using ArcGIS", category: "certification", era: "old", image: "field-data-collection-and-management-using-arcgis", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering field data collection workflows with ArcGIS mobile apps.", software: ["ArcGIS Field Maps", "Survey123"], details: "Covered mobile data collection design, offline maps, and field-to-office data synchronization." },
  { id: "cert_data_reviewer", type: "certificate", title: "Introducing Data Reviewer for Data Quality", category: "certification", era: "old", image: "introducing-data-reviewer-for-data-quality", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering automated quality assurance workflows.", software: ["ArcGIS Pro", "Data Reviewer"], details: "Covered building and running automated QA/QC checks for topological consistency and attribute validation." },
  { id: "cert_creating_maps", type: "certificate", title: "Creating Maps and Visualizations with ArcGIS", category: "certification", era: "old", image: "creating-maps-and-visualizations-with-arcgis", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering cartographic design and map visualization techniques.", software: ["ArcGIS Pro"], details: "Covered thematic mapping, symbology design, and layout composition best practices." },
  { id: "cert_story_maps", type: "certificate", title: "Introduction to Esri Story Maps", category: "certification", era: "old", image: "introduction-to-esri-story-maps", issuer: "Esri North Africa Training Center", year: "2023", desc: "Certification covering narrative web mapping with Esri Story Maps.", software: ["ArcGIS StoryMaps"], details: "Covered building narrative-driven web maps combining text, imagery, and interactive map panels." },
  { id: "cert_pro_essential", type: "certificate", title: "ArcGIS Pro: Essential Workflows", category: "certification", era: "old", image: "arcgis-pro-essential-workflows", issuer: "Esri North Africa Training Center", year: "2023", desc: "Foundational certification covering core ArcGIS Pro workflows.", software: ["ArcGIS Pro"], details: "Covered project setup, layer management, and core editing and mapping workflows in ArcGIS Pro." },
  { id: "cert_intro_gis", type: "certificate", title: "Introduction to GIS Using ArcGIS", category: "certification", era: "old", image: "introduction-to-gis-using-arcgis", issuer: "Esri North Africa Training Center", year: "2023", desc: "Foundational certification introducing core GIS concepts.", software: ["ArcGIS Pro"], details: "Covered core GIS concepts including coordinate systems, spatial data models, and basic analysis." },
  { id: "cert_going_places", type: "certificate", title: "Going Places with Spatial Analysis", category: "certification", era: "new", image: "going-places-with-spatial-analysis-certificate-03062024", issuer: "Esri Training (MOOC)", year: "2024", desc: "MOOC certification covering applied spatial analysis use cases.", software: ["ArcGIS Pro"], details: "Completed a massive open online course covering real-world applied spatial analysis scenarios." },
  { id: "cert_python_everyone", type: "certificate", title: "Python for Everyone", category: "certification", era: "new", image: "python-for-everyone-certificate-02062024", issuer: "Esri Training", year: "2024", desc: "Certification covering Python fundamentals for GIS applications.", software: ["Python"], details: "Covered Python language fundamentals oriented toward GIS scripting and automation use cases." },
  { id: "cert_python_scripting", type: "certificate", title: "Python Scripting: Modifying Layer Properties", category: "certification", era: "new", image: "python-scripting-modifying-layer-properties-certificate-02142024", issuer: "Esri Training", year: "2024", desc: "Certification covering Python-based layer property automation in ArcGIS Pro.", software: ["Python", "ArcPy"], details: "Covered using ArcPy to programmatically modify layer symbology, visibility, and properties." },
  { id: "cert_python_iti", type: "certificate", title: "Python Programming Basics", category: "certification", era: "old", image: "python-certificate-iti", issuer: "Mahara Tech, ITI", year: "2024", desc: "Foundational Python programming certification.", software: ["Python"], details: "Covered Python syntax, control flow, and basic data structures." },
  { id: "cert_icdl_1", type: "certificate", title: "ICDL Certificate", category: "certification", era: "old", image: "icdl-certificate1", issuer: "Ministry of Communications and IT", year: "2018", desc: "International Computer Driving License certification, part one.", software: [], details: "Covered core computer literacy skills including office productivity software." },
  { id: "cert_icdl_2", type: "certificate", title: "ICDL Certificate", category: "certification", era: "old", image: "icdl-certificate2", issuer: "Ministry of Communications and IT", year: "2018", desc: "International Computer Driving License certification, part two.", software: [], details: "Covered advanced computer literacy modules complementing the first ICDL certificate." },
  { id: "cert_gis_general", type: "certificate", title: "GIS Certificate", category: "certification", era: "old", image: "gis-certificate", issuer: "Training Center", year: "2019", desc: "General GIS fundamentals certification.", software: ["ArcGIS"], details: "Covered foundational GIS theory and practical mapping exercises." },
  { id: "cert_degree", type: "certificate", title: "B.A. in Geography", category: "certification", era: "old", image: "faculty-of-arts-department-of-geography", issuer: "Cairo University", year: "2019", desc: "Bachelor's degree with a focus on physical and human geography.", software: [], details: "Core coursework in physical geography, cartographic theory, and remote sensing fundamentals." },

  // ---------- CONFERENCES ----------
  { id: "conf_esri_ksa_2025_cert", type: "conference", title: "Esri Saudi Arabia User Conference 2025 — Certificate", category: "conference", era: "new", image: "conference1", issuer: "Esri Saudi Arabia User Conference 2025", year: "2025", location: "Riyadh, Saudi Arabia", desc: "Certificate of attendance/participation at the Esri Saudi Arabia User Conference 2025.", software: [], details: "Attended the Esri Saudi Arabia User Conference 2025 (its 3rd edition) in Riyadh, engaging with sessions and exhibits on the latest GIS, mapping, and spatial analysis technology." },
  { id: "conf_esri_mena_2026_cert", type: "conference", title: "Esri MENA User Conference 2026 — Certificate", category: "conference", era: "new", image: "conference3", issuer: "Esri MENA User Conference 2026", year: "2026", location: "Riyadh, Saudi Arabia", desc: "Certificate of attendance/participation at the first Esri MENA User Conference 2026.", software: [], details: "Attended the first-ever Esri MENA User Conference, held in Riyadh on January 20-21, 2026, following up on the prior year's Saudi Arabia conference with continued engagement in the regional Esri GIS community." },
  { id: "conf_esri_mena_2026_photo", type: "conference", title: "Esri MENA User Conference 2026", category: "conference", era: "new", image: "conference4", issuer: "Esri MENA User Conference 2026", year: "2026", location: "Riyadh, Saudi Arabia", desc: "On the ground at the first Esri MENA User Conference 2026.", software: [], details: "A moment from the first Esri MENA User Conference in Riyadh — connecting with the regional GIS and Esri partner ecosystem." }
];

function TypeBadge({ type }: { type: ProjectType }) {
  const config = {
    map: { icon: MapIcon, label: "Map", color: "text-emerald-400" },
    certificate: { icon: Award, label: "Certificate", color: "text-amber-400" },
    conference: { icon: Users, label: "Conference", color: "text-fuchsia-400" }
  }[type];
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 text-[9px] font-mono tracking-widest uppercase ${config.color}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
}

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [modalImageStatus, setModalImageStatus] = useState<"loading" | "loaded" | "error">("loading");
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [heroError, setHeroError] = useState(false);
  const modalImgRef = useRef<HTMLImageElement>(null);
  // The mobile filter pill rail's own horizontally-scrolling container — tapping
  // a pill scrolls only this element to center the tapped pill, never the page
  // (see the rail's onClick below for why that distinction matters).
  const pillRailRef = useRef<HTMLDivElement>(null);
  // Tracks the touch start point for the lightbox's swipe-to-navigate gesture
  // (mobile has no hover, so the prev/next buttons are hidden there in favor
  // of this — see touchStart/touchEnd handlers on the dialog below).
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  // The mobile "Swipe" hint should appear once, the first time the lightbox is
  // opened in this visit, then auto-fade — and never again, even when the
  // user swipes between images or closes/reopens the lightbox. swipeHintDoneRef
  // guards the "only once ever" part; the effect below (keyed on selectedProject
  // turning truthy) is what actually starts the visible/timeout cycle, so the
  // 3.2s window begins when the modal opens rather than ticking down unseen
  // while the user is still browsing the page.
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const swipeHintDoneRef = useRef(false);

  // Prevent background scrolling on mobile when the filter drawer is open.
  // This shares a reference-counted lock with the lightbox's scroll-lock effect
  // below, instead of each independently writing document.body.style.overflow.
  // Two independent locks that each save/restore "whatever overflow was at the
  // time" can stomp on each other if the drawer closes while the lightbox is
  // opening (or vice versa), permanently stranding body on "hidden" with no
  // further effect left to ever clear it — which is what produced a page that
  // rendered the hero and stopped, with scrolling completely disabled.
  useEffect(() => {
    if (isDrawerOpen) {
      acquireScrollLock();
      return () => releaseScrollLock();
    }
  }, [isDrawerOpen]);

  // Reset states when project changes
  useEffect(() => {
    setIsDetailsExpanded(false);

    if (!selectedProject) {
      setModalImageStatus("loading");
      return;
    }

    // Check if image is already cached
    const probe = new window.Image();
    probe.src = largeOf(selectedProject.image);
    if (probe.complete && probe.naturalWidth > 0) {
      setModalImageStatus("loaded");
    } else {
      setModalImageStatus("loading");
    }
  }, [selectedProject]);

  // Limits for progressive loading
  const [visibleMaps, setVisibleMaps] = useState(6);
  const [visibleCerts, setVisibleCerts] = useState(6);

  // Reset limits when active category changes
  useEffect(() => {
    setVisibleMaps(6);
    setVisibleCerts(6);
  }, [activeCategory]);

  const getCategoryIcon = (id: string, active: boolean) => {
    const className = `w-3.5 h-3.5 transition-transform duration-300 ${
      active ? "text-neutral-950 scale-110" : "text-emerald-400 group-hover:scale-110"
    }`;
    switch (id) {
      case "all":
        return <Grid className={className} />;
      case "maps":
        return <MapIcon className={className} />;
      case "certification":
        return <Award className={className} />;
      case "conference":
        return <Users className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  const getCategoryCount = (id: string) => {
    switch (id) {
      case "all":
        return [heroProject, ...projects].length;
      case "maps":
        return [heroProject, ...projects.filter(p => p.type === "map")].length;
      case "certification":
        return projects.filter(p => p.type === "certificate").length;
      case "conference":
        return projects.filter(p => p.type === "conference").length;
      default:
        return 0;
    }
  };

  const baseFilteredProjects = (() => {
    switch (activeCategory) {
      case "all":
        return [heroProject, ...projects];
      case "maps":
        return [heroProject, ...projects.filter(p => p.type === "map")];
      case "certification":
        return projects.filter(p => p.type === "certificate");
      case "conference":
        return projects.filter(p => p.type === "conference");
      default:
        return [heroProject, ...projects];
    }
  })();

  // Maps/certificates/code are rendered as fully separate sections (see ProjectSection
  // calls below), so they can never visually interleave. Within the maps section, items
  // are clustered by orientation (portrait, then square, then landscape) once known. The two Crater
  // Lake maps get a composite key that places them first within their orientation
  // bracket and keeps them in a fixed relative order, so they always land adjacent.
  const pairedIds = ["crater_lake_1", "crater_lake_2"];
  const orientationRank: Record<Orientation, number> = { portrait: 0, square: 1, landscape: 2 };
  const sortKey = (p: Project): [number, number, number] => {
    if (p.id === "saudi_topo") return [-1, 0, 0];
    if (p.id === "arctic_atlas") return [-1, 1, 0];
    if (p.id === "restless_earth_other_face") return [-1, 1, 1];

    const orientation = STATIC_ORIENTATIONS[p.id] ?? "landscape";
    const pairedIndex = pairedIds.indexOf(p.id);
    return [orientationRank[orientation], pairedIndex === -1 ? 1 : 0, pairedIndex === -1 ? 0 : pairedIndex];
  };
  const filteredProjects = [...baseFilteredProjects].sort((a, b) => {
    if (a.type === "map" && b.type === "map") {
      const [aOri, aGroup, aIdx] = sortKey(a);
      const [bOri, bGroup, bIdx] = sortKey(b);
      if (aOri !== bOri) return aOri - bOri;
      if (aGroup !== bGroup) return aGroup - bGroup;
      return aIdx - bIdx;
    }
    return 0;
  });

  // The hero map can also be opened in the viewer; include it as a navigable item
  // only when it's the currently open project, so normal grid navigation stays
  // scoped to the filtered set.
  const viewerList = selectedProject
    ? (filteredProjects.some(p => p.id === selectedProject.id)
        ? filteredProjects
        : [selectedProject, ...filteredProjects])
    : filteredProjects;

  const currentIndex = selectedProject
    ? viewerList.findIndex(p => p.id === selectedProject.id)
    : -1;

  const goToAdjacent = (direction: 1 | -1) => {
    if (currentIndex === -1 || viewerList.length === 0) return;
    const nextIndex = (currentIndex + direction + viewerList.length) % viewerList.length;
    setSelectedProject(viewerList[nextIndex]);
  };

  // Swipe-to-navigate for the lightbox on touch devices, where the prev/next
  // buttons are hidden (no hover affordance to discover them, and they crowd
  // a small screen). A horizontal swipe past a minimum distance — and clearly
  // more horizontal than vertical, so it doesn't fight a vertical scroll
  // attempt — calls the same goToAdjacent used by the buttons and arrow keys.
  const SWIPE_THRESHOLD = 50;
  const handleTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const handleTouchEnd = (e: TouchEvent) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      goToAdjacent(dx < 0 ? 1 : -1);
    }
  };

  // Lock page scroll while the fullscreen viewer is open (shares the same
  // reference-counted lock as the drawer effect above). Also toggles a body
  // class that Navbar already watches for via MutationObserver, so the site
  // navbar hides itself while the lightbox is open.
  useEffect(() => {
    if (selectedProject) {
      acquireScrollLock();
      document.body.classList.add("portfolio-modal-open");
      return () => {
        releaseScrollLock();
        document.body.classList.remove("portfolio-modal-open");
      };
    }
  }, [selectedProject]);

  // Show the mobile swipe hint once per visit: starts when the lightbox first
  // opens (not on page load, so it isn't silently expired before the user
  // gets there), and never again on later opens/swipes (swipeHintDoneRef).
  useEffect(() => {
    if (!selectedProject || swipeHintDoneRef.current) return;
    swipeHintDoneRef.current = true;
    setShowSwipeHint(true);
    const timer = setTimeout(() => setShowSwipeHint(false), 3200);
    return () => clearTimeout(timer);
  }, [selectedProject]);

  // Close on Escape, navigate with arrow keys
  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
      if (e.key === "ArrowRight") goToAdjacent(1);
      if (e.key === "ArrowLeft") goToAdjacent(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedProject, currentIndex, viewerList.length]);

  return (
    <div
      id="portfolio"
      className="py-8 sm:py-12 lg:py-16 flex flex-col gap-8 scroll-mt-28"
    >
      {/* Title */}
      <SectionHeader
        titleText="Portfolio"
        titleAccent="Gallery"
        description="Selected maps, spatial analyses, certificates, and conferences. Click any tile to see it full size with project details."
        className="mb-2"
      />
      {/* Hero Showcase: Flagship KSA Map + Featured Maps Pair side-by-side */}
      {(activeCategory === "all" || activeCategory === "maps") && (
        <div className="flex flex-col gap-6 w-full">
          {/* Hero Banner — flagship map, shown at full natural size */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => setSelectedProject(heroProject)}
            data-cursor="project"
            data-cursor-title={heroProject.title}
            data-cursor-details={heroProject.software?.[0] || heroProject.type || "Project"}
            className="group relative w-full overflow-hidden border border-white/10 hover:border-emerald-500/30 cursor-pointer transition-all duration-500 md:group-hover:cursor-none bg-black/40 min-h-[300px] sm:min-h-[400px]"
          >
            {/* Pulsing/shimmering high-tech GIS-inspired skeleton placeholder */}
            {!heroLoaded && !heroError && (
              <div className="absolute inset-0 z-10 bg-[#04070a] flex flex-col items-center justify-center p-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/[0.04] to-transparent -translate-x-full animate-shimmer" style={{ animationDuration: '2.5s', animationIterationCount: 'infinite' }} />
                <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,rgba(16,185,129,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.15)_1px,transparent_1px)] bg-[size:24px_24px]" />
                <div className="relative flex flex-col items-center gap-4">
                  <div className="relative w-16 h-16 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-2 border-emerald-500/5 border-t-emerald-400 animate-spin" style={{ animationDuration: '1.5s' }} />
                    <div className="absolute w-12 h-12 rounded-full border border-teal-500/10 animate-pulse" />
                    <Globe className="w-7 h-7 text-emerald-400/50" />
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <span className="text-xs font-mono tracking-widest text-emerald-400/60 uppercase font-semibold">Loading mapship Map Terrain</span>
                    
                  </div>
                </div>
              </div>
            )}

            {/* Graceful error fallback state for Hero Project */}
            {heroError && (
              <div className="absolute inset-0 z-10 bg-[#06090d] flex flex-col items-center justify-center p-8 text-center border border-red-500/20">
                <div className="p-4 rounded-full bg-red-500/10 border border-red-500/20 mb-4 text-red-400">
                  <Globe className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="text-lg font-display font-medium text-white/90 max-w-xl">
                  {heroProject.title}
                </h3>
                <p className="text-xs text-red-400/70 font-mono mt-1.5 uppercase tracking-widest">
                  Image unavailable
                </p>
                <span className="text-xs text-white/40 mt-3 hover:text-emerald-400 underline transition-colors">
                  Click to browse details & software stack
                </span>
              </div>
            )}

            <img
              src={thumbOf(heroProject.image)}
              alt={heroProject.title}
              loading="eager"
              decoding="async"
              onLoad={() => setHeroLoaded(true)}
              onError={() => setHeroError(true)}
              className={`w-full h-auto block transition-all duration-1000 ease-out ${
                heroLoaded 
                  ? "relative opacity-100 scale-100 blur-0" 
                  : "absolute inset-0 w-full h-full object-cover opacity-35 scale-[1.04] pointer-events-none blur-xl"
              }`}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/95 via-[#030303]/40 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#030303]/60 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 ease-[0.16,1,0.3,1] pointer-events-none group-hover:pointer-events-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-mono tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/30 px-3 py-1.5 rounded-full text-emerald-300">
                  Flagship Work
                </span>
                <span className="text-[10px] font-mono tracking-widest uppercase bg-white/5 border border-white/15 px-3 py-1.5 rounded-full text-white/70">
                  {heroProject.scale}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-display font-medium text-white mb-2 max-w-xl">
                {heroProject.title}
              </h3>
              <p className="text-sm sm:text-base text-white/75 font-serif max-w-lg leading-relaxed mb-4">
                {heroProject.desc}
              </p>

              <div className="pt-4 border-t border-white/10 flex flex-col gap-3 max-w-2xl mb-4">
                {/* Georeferencing & Spatial Info */}
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {heroProject.reference && (
                    <div className="flex items-center gap-1.5 text-xs text-white/60 font-mono">
                      <Globe className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{heroProject.reference}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-xs text-white/60 font-mono">
                    <Layers className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Scale: {heroProject.scale}</span>
                  </div>
                </div>

                {/* Software Stack */}
                <div className="flex flex-wrap gap-1.5">
                  {heroProject.software.map((sw, idx) => (
                    <span key={idx} className="text-[10px] font-mono bg-white/5 border border-white/10 px-2.5 py-1 rounded text-white/80">
                      {sw}
                    </span>
                  ))}
                </div>

                {/* Precise technical description */}
                <p className="text-xs text-white/70 leading-relaxed font-sans font-light bg-black/40 backdrop-blur-sm p-3 rounded-lg border border-white/5">
                  {heroProject.details}
                </p>
              </div>

              <div className="flex items-center gap-2 text-emerald-300 text-sm font-medium">
                View full map and details
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
              </div>
            </div>

          </motion.div>
        </div>
      )}

      {/* Mobile Filter Trigger & Control Panel */}
      <div className="flex md:hidden flex-col gap-3.5 p-4 bg-[#080b0e]/95 backdrop-blur-xl border border-white/10 rounded-2xl mb-8 mx-4 shadow-[0_12px_40px_rgba(0,0,0,0.65)] relative z-30 select-none">
        {/* Header Summary Row */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col min-w-0">
            <span className="text-[9px] font-mono text-white/40 tracking-widest uppercase">Collection Filter</span>
            <span className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5 truncate">
              {getCategoryIcon(activeCategory, false)}
              <span className="truncate text-white">{categories.find(c => c.id === activeCategory)?.name}</span>
            </span>
          </div>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 hover:bg-white/10 active:scale-95 border border-white/10 rounded-xl text-white/80 text-xs font-mono transition-all duration-200 shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
            <span>Info</span>
          </button>
        </div>

        {/* Custom subtle divider */}
        <div className="h-[1px] bg-white/5 w-full" />

        {/* Horizontal Swipable Pill Rail */}
        <div className="relative w-full -mx-1 px-1">
          <div
            ref={pillRailRef}
            className="w-full overflow-x-auto no-scrollbar flex items-center gap-2 py-0.5 snap-x snap-mandatory"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              const count = getCategoryCount(cat.id);
              return (
                <button
                  key={cat.id}
                  onClick={(e) => {
                    setActiveCategory(cat.id);
                    // Center the tapped pill within the rail itself only. The
                    // previous call here used the button's own scrollIntoView(),
                    // which walks every scrollable ancestor — not just this rail
                    // — and on some devices that included the page itself,
                    // producing a brief horizontal page-shift/clip right as the
                    // smooth-scroll animation played (cut-off text on both
                    // edges). Computing the offset and calling scrollTo directly
                    // on the rail's own ref keeps the scroll fully contained.
                    const rail = pillRailRef.current;
                    const btn = e.currentTarget;
                    if (rail) {
                      const target =
                        btn.offsetLeft - rail.clientWidth / 2 + btn.clientWidth / 2;
                      rail.scrollTo({ left: target, behavior: "smooth" });
                    }
                  }}
                  className={`group relative flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-300 cursor-pointer select-none shrink-0 snap-center outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 ${
                    active
                      ? "text-neutral-950 font-bold bg-gradient-to-r from-emerald-400 to-teal-400 shadow-[0_4px_12px_rgba(52,211,153,0.3)]"
                      : "text-white/60 bg-white/[0.03] border border-white/5 hover:text-white hover:bg-white/[0.08]"
                  }`}
                >
                  <span className="relative z-10 flex items-center justify-center">
                    {getCategoryIcon(cat.id, active)}
                  </span>
                  <span className="relative z-10 whitespace-nowrap">{cat.name}</span>
                  <span
                    className={`relative z-10 px-1.5 py-0.5 text-[8px] font-semibold font-mono rounded-md transition-all duration-300 ${
                      active
                        ? "bg-black/10 text-neutral-900"
                        : "bg-white/5 text-white/40"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop/Tablet Category Tabs - Hidden on Mobile */}
      <div className="hidden md:block mb-10 max-w-7xl mx-auto px-4 z-10 relative">
        <div className="relative w-full">
          <div className="w-full flex justify-center py-2 -my-2">
            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-[#080b0e]/90 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_15px_45px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.05)] select-none">
              {categories.map((cat) => {
                const active = activeCategory === cat.id;
                const count = getCategoryCount(cat.id);
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`group relative flex items-center gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-xs font-mono tracking-wider transition-all duration-300 cursor-pointer select-none outline-none focus-visible:ring-1 focus-visible:ring-emerald-400 ${
                      active
                        ? "text-neutral-950 font-semibold"
                        : "text-white/60 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {active && (
                      <motion.div
                        layoutId="activeCategoryBg"
                        className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full z-0 shadow-[0_4px_20px_rgba(52,211,153,0.35)]"
                        transition={{ type: "spring", stiffness: 380, damping: 28 }}
                      />
                    )}
                    
                    {/* Icon */}
                    <span className="relative z-10 flex items-center justify-center">
                      {getCategoryIcon(cat.id, active)}
                    </span>
                    
                    {/* Name */}
                    <span className="relative z-10 whitespace-nowrap">{cat.name}</span>
                    
                    {/* Item Count Indicator */}
                    <span
                      className={`relative z-10 px-1.5 py-0.5 text-[9px] font-semibold font-mono rounded-md transition-all duration-300 ${
                        active
                          ? "bg-black/10 text-neutral-900"
                          : "bg-white/5 text-white/40 group-hover:bg-white/10 group-hover:text-white/70"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer (Slide-up sheet with backdrop - elevated z-index for full overlay compatibility rendered in viewport body portal) */}
      {typeof window !== 'undefined' && createPortal(
        <AnimatePresence>
          {isDrawerOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsDrawerOpen(false)}
                className="fixed inset-0 bg-black/90 backdrop-blur-md z-[200] md:hidden"
              />

              {/* Drawer */}
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 26, stiffness: 230 }}
                className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-[#06080b] border-t border-white/10 rounded-t-[2.5rem] z-[210] px-6 pt-5 pb-8 flex flex-col md:hidden shadow-[0_-15px_40px_rgba(0,0,0,0.85)]"
              >
                {/* Drag handle decoration */}
                <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-5 shrink-0" />

                {/* Drawer Header */}
                <div className="flex items-center justify-between mb-6 shrink-0">
                  <div>
                    <h4 className="text-lg font-display font-medium text-white flex items-center gap-2">
                      <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
                      Filter Projects
                    </h4>
                    <p className="text-xs text-white/50 font-mono mt-0.5">Choose a collection</p>
                  </div>
                  <button
                    onClick={() => setIsDrawerOpen(false)}
                    className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/5 active:scale-90 rounded-full text-white/70 hover:text-white transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Category List */}
                <div className="flex flex-col gap-3 overflow-y-auto pr-1 no-scrollbar pb-4">
                  {categories.map((cat) => {
                    const active = activeCategory === cat.id;
                    const count = getCategoryCount(cat.id);
                    const categoryDescriptions: Record<string, string> = {
                      all: "All works: Full archive of maps, certificates, and conferences.",
                      cartography: "Newest maps showcasing modern cartographic design.",
                      maps: "Complete maps collection, including physical and historical series.",
                      certification: "Academic records and professional GIS certificates.",
                      conference: "Esri conferences attended — certificates and event photos."
                    };
                    const desc = categoryDescriptions[cat.id] || "";

                    return (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setActiveCategory(cat.id);
                          setIsDrawerOpen(false);
                        }}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer relative group ${
                          active
                            ? "bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-emerald-500/40 text-white shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                            : "bg-white/[0.02] border-white/5 text-white/70 hover:border-white/15"
                        }`}
                      >
                        {active && (
                          <div className="absolute left-0 top-3 bottom-3 w-1.5 bg-gradient-to-b from-emerald-400 to-teal-400 rounded-r-md" />
                        )}

                        <div className={`p-2.5 rounded-xl border shrink-0 ${
                          active 
                            ? "bg-emerald-500/20 border-emerald-500/25 text-emerald-400" 
                            : "bg-white/5 border-white/5 text-emerald-400/70"
                        }`}>
                          {getCategoryIcon(cat.id, active)}
                        </div>

                        <div className="flex-1 min-w-0 pr-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`text-sm font-semibold tracking-wide ${active ? 'text-white' : 'text-white/90'}`}>
                              {cat.name}
                            </span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-semibold ${
                              active 
                                ? 'bg-emerald-500/20 text-emerald-300' 
                                : 'bg-white/5 text-white/40'
                            }`}>
                              {count} {count === 1 ? 'item' : 'items'}
                            </span>
                          </div>
                          <p className="text-xs text-white/50 leading-normal mt-1 pr-4">
                            {desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>,
        document.body
      )}

      {/* Three separate sections — maps, then certificates, then
          conferences — never interleaved */}
      <div className="flex flex-col gap-12">
        <ProjectSection
          type="map"
          items={filteredProjects.filter(p => p.type === "map" && p.id !== "saudi_topo" && p.id !== "arctic_atlas" && p.id !== "restless_earth_other_face")}
          featuredPair={
            filteredProjects.some(p => p.id === "arctic_atlas") && filteredProjects.some(p => p.id === "restless_earth_other_face")
              ? [arcticAtlasProject, restlessEarthProject]
              : undefined
          }
          onSelect={setSelectedProject}
          visibleLimit={visibleMaps}
          onShowMore={() => setVisibleMaps(Infinity)}
        />
        <ProjectSection
          type="certificate"
          items={filteredProjects.filter(p => p.type === "certificate")}
          onSelect={setSelectedProject}
          visibleLimit={visibleCerts}
          onShowMore={() => setVisibleCerts(Infinity)}
        />
        <ProjectSection
          type="conference"
          items={filteredProjects.filter(p => p.type === "conference")}
          onSelect={setSelectedProject}
        />
      </div>

      {/* Premium Lightbox Modal — rendered in a document.body portal, same as the
          mobile filter drawer above. PortfolioGallery sits inside an ancestor
          <ScrollAnimate> wrapper in App.tsx that applies an inline `transform`
          for its reveal animation, and any transformed ancestor becomes the
          containing block for `position: fixed` descendants per the CSS spec.
          Without the portal, this modal's `fixed inset-0` resolved against that
          ancestor's (large, scrolled) box instead of the viewport — it mounted
          and its image loaded, but rendered far off-screen/stretched, which is
          what looked like "the image won't open". */}
      {typeof window !== 'undefined' && createPortal(
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[999] bg-[#030303] flex flex-col overflow-hidden"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Backdrop — clicking anywhere outside the image itself closes the viewer */}
            <div
              className="absolute inset-0 cursor-zoom-out"
              onClick={() => setSelectedProject(null)}
            />

            {/* Full image container — fixed stage spanning the whole modal, independent
                of the details panel's expand/collapse state. Several source images are
                very large print-resolution exports (multi-thousand-px, 10-20MB JPEGs),
                which can take a visible moment to decode — or silently fail to decode
                at all on memory-constrained mobile browsers. We surface that decode
                state explicitly (spinner / error message) instead of leaving a blank
                black box, which is what a stalled or failed decode looks like by default. */}
            <div
              className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-16 pointer-events-none"
            >
              {modalImageStatus === "loading" && (
                <div className="absolute flex flex-col items-center gap-3 text-white/50 z-[1002]">
                  <div className="w-8 h-8 border-2 border-white/20 border-t-emerald-400 rounded-full animate-spin" />
                  <span className="text-[10px] font-mono tracking-widest uppercase">Loading full-resolution image…</span>
                </div>
              )}

              {modalImageStatus === "error" && (
                <div className="absolute flex flex-col items-center gap-3 text-white/60 max-w-sm text-center px-6 z-[1002]">
                  <span className="text-[10px] font-mono tracking-widest uppercase text-red-400">Image failed to load</span>
                  <p className="text-xs text-white/50">
                    This image may be too large to decode on this device. Try the "Raw High-Res" link below to open it directly.
                  </p>
                </div>
              )}

              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedProject.id}
                  ref={(el) => {
                    (modalImgRef as any).current = el;
                    if (el && el.complete && el.naturalWidth > 0 && modalImageStatus !== "loaded") {
                      setModalImageStatus("loaded");
                    }
                  }}
                  src={largeOf(selectedProject.image)}
                  alt={selectedProject.title}
                  loading="eager"
                  decoding="async"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-full w-auto object-contain pointer-events-auto rounded-xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.85)]"
                  style={{
                    maxHeight: "calc(100vh - 2rem)",
                    pointerEvents: "auto"
                  }}
                  onLoad={(e) => {
                    const el = e.currentTarget;
                    if (el.naturalWidth > 0) {
                      setModalImageStatus("loaded");
                    } else {
                      setModalImageStatus("error");
                    }
                  }}
                  onError={() => setModalImageStatus("error")}
                />
              </AnimatePresence>
            </div>

            {/* Close & Action buttons — high z-index, above the image */}
            <div className="absolute top-5 right-5 sm:top-7 sm:right-7 z-[1001] flex items-center gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDetailsExpanded(!isDetailsExpanded);
                }}
                title="Show project details"
                className={`p-2.5 rounded-full border hover:scale-110 transition-all duration-300 cursor-pointer backdrop-blur-sm pointer-events-auto flex items-center gap-1 text-xs font-mono px-3 ${
                  isDetailsExpanded
                    ? "bg-emerald-500 text-black border-emerald-500"
                    : "bg-black/50 border-white/15 text-white/80 hover:bg-emerald-500 hover:text-black hover:border-emerald-500"
                }`}
              >
                {isDetailsExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                <span className="hidden md:inline">Details</span>
              </button>
              <a
                href={fullOf(selectedProject.image)}
                target="_blank"
                rel="noopener noreferrer"
                title="Open original raw resolution map in new tab"
                className="p-2.5 rounded-full bg-black/50 border border-white/15 hover:bg-emerald-500 hover:text-black hover:border-emerald-500 hover:scale-110 transition-all duration-300 cursor-pointer text-white/80 backdrop-blur-sm flex items-center gap-1.5 text-xs font-mono font-medium px-4 pointer-events-auto"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">Raw High-Res</span>
              </a>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close full screen view"
                className="p-2.5 rounded-full bg-black/50 border border-white/15 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 cursor-pointer text-white/80 hover:text-white backdrop-blur-sm pointer-events-auto"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Prev / Next navigation — hidden on mobile (hidden sm:flex). Touch
                screens have no hover affordance to discover these, and at phone
                width they crowd the image, so mobile uses the swipe gesture on
                the dialog (handleTouchStart/handleTouchEnd) instead. */}
            {viewerList.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); goToAdjacent(-1); }}
                  aria-label="Previous"
                  className="hidden sm:flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[1001] p-3 rounded-full bg-black/50 border border-white/15 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 cursor-pointer text-white/80 hover:text-white backdrop-blur-sm"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); goToAdjacent(1); }}
                  aria-label="Next"
                  className="hidden sm:flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[1001] p-3 rounded-full bg-black/50 border border-white/15 hover:bg-white/10 hover:border-white/30 hover:scale-110 transition-all duration-300 cursor-pointer text-white/80 hover:text-white backdrop-blur-sm"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Mobile-only swipe hint — shown once on first mount (3.2s,
                    see showSwipeHint above), not on every modal open/swipe. */}
                <AnimatePresence>
                  {showSwipeHint && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="sm:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[1001] pointer-events-none flex items-center gap-2 bg-black/55 border border-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-[10px] font-mono tracking-widest uppercase text-white/70"
                    >
                      <ChevronLeft className="w-3 h-3" />
                      <span>Swipe</span>
                      <ChevronRight className="w-3 h-3" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {/* Top-left badges */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-7 z-[1001] flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full border bg-black/40 backdrop-blur-sm border-white/15">
                <TypeBadge type={selectedProject.type} />
              </span>
              {selectedProject.era === "new" && (
                <span className="text-[9px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-full border backdrop-blur-sm bg-emerald-500/15 border-emerald-500/30 text-emerald-300">
                  New
                </span>
              )}
            </div>

            {/* Details overlay drawer — hidden by default, opened via the
                "Details" button next to Zoom/Raw High-Res. Rendered only
                while open, instead of an always-visible bottom bar, so the
                image gets the full stage by default. */}
            <AnimatePresence>
              {isDetailsExpanded && (
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 24 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-0 left-0 right-0 z-[1000] bg-gradient-to-t from-[#020304] via-[#05070a]/98 to-[#05070a]/90 border-t border-white/10 backdrop-blur-md"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="max-w-4xl mx-auto px-6 py-5 flex flex-col max-h-[60vh] overflow-y-auto">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase">
                          {selectedProject.type === "map" ? "Cartography & Spatial Work" : selectedProject.type === "certificate" ? "Credentials & Certificates" : selectedProject.type === "conference" ? "Conferences & Events" : "Technical Development"}
                        </span>
                        <h3 className="text-lg sm:text-xl font-display font-medium tracking-wide text-white mt-0.5">
                          {selectedProject.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => setIsDetailsExpanded(false)}
                        aria-label="Close details"
                        className="p-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white transition-all duration-300 cursor-pointer pointer-events-auto shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mt-4 pt-4 border-t border-white/5 space-y-4">
                      <p className="text-sm text-white/80 font-light leading-relaxed font-serif italic border-l-2 border-emerald-500/40 pl-4">
                        {selectedProject.desc}
                      </p>

                      <div>
                        <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">
                          {selectedProject.type === "certificate" ? "Certification Scope" : selectedProject.type === "conference" ? "Event Highlights" : "Project Execution & Blueprint"}
                        </h4>
                        <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-light">
                          {selectedProject.details}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/5 pt-4">
                        {selectedProject.type === "certificate" ? (
                          <>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Issued by</h4>
                              <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono">
                                <Award className="w-3.5 h-3.5 text-amber-400" />
                                <span>{selectedProject.issuer}</span>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Year</h4>
                              <span className="text-xs text-white/80 font-mono">{selectedProject.year}</span>
                            </div>
                          </>
                        ) : selectedProject.type === "conference" ? (
                          <>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Event</h4>
                              <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono">
                                <Users className="w-3.5 h-3.5 text-fuchsia-400" />
                                <span>{selectedProject.issuer}</span>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Year</h4>
                              <span className="text-xs text-white/80 font-mono">{selectedProject.year}</span>
                            </div>
                            {selectedProject.location && (
                              <div className="sm:col-span-2">
                                <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Location</h4>
                                <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono">
                                  <Globe className="w-3.5 h-3.5 text-fuchsia-400" />
                                  <span>{selectedProject.location}</span>
                                </div>
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Software Stack</h4>
                              <div className="flex flex-wrap gap-1.5">
                                {selectedProject.software.map((sw, sIdx) => (
                                  <span key={sIdx} className="text-[9px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/80">
                                    {sw}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="text-[10px] font-mono tracking-widest text-white/40 uppercase mb-1">Spatial Metadata</h4>
                              <div className="flex flex-col gap-1">
                                {selectedProject.reference && (
                                  <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono">
                                    <Globe className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="truncate">{selectedProject.reference}</span>
                                  </div>
                                )}
                                {selectedProject.scale && (
                                  <div className="flex items-center gap-1.5 text-xs text-white/80 font-mono">
                                    <Layers className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Scale: {selectedProject.scale}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}

    </div>
  );
}

function ProjectCard({ project, onSelect, priority }: {
  key?: string;
  project: Project;
  onSelect: (p: Project) => void;
  priority?: boolean;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isError, setIsError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [project.image]);

  return (
    <motion.div
      layout
      key={project.id}
      variants={itemVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      data-cursor="project"
      data-cursor-title={project.title}
      data-cursor-details={project.software?.[0] || project.type || "Project"}
      className="group w-full relative cursor-pointer focus:outline-none md:group-hover:cursor-none"
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
    >
      <TiltCard
        className="liquid-glass overflow-hidden border border-white/5 group-hover:border-emerald-500/40 transition-all duration-500 relative bg-black/40"
      >
        {/* Conferences mix wide certificate scans and tall portrait event photos,
            so unlike maps/certs (shown at natural height below), they get a
            uniform aspect-ratio frame with object-cover — a consistent photo-wall
            tile instead of a jagged row of mismatched heights. The full,
            uncropped image is still what opens in the lightbox (object-contain
            there), so nothing is permanently lost by the crop here. */}
        <div className={`relative w-full overflow-hidden ${
          project.type === "conference" 
            ? "aspect-[4/3]" 
            : (isLoaded ? "h-auto" : getAspectClass(project.id))
        }`}>
          {/* Pulsing/shimmering high-tech GIS-inspired skeleton placeholder */}
          {!isLoaded && !isError && (
            <div className="absolute inset-0 z-10 bg-[#04070a] flex flex-col items-center justify-center p-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-500/[0.03] to-transparent -translate-x-full animate-shimmer" style={{ animationDuration: '2.5s', animationIterationCount: 'infinite' }} />
              <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,rgba(16,185,129,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.15)_1px,transparent_1px)] bg-[size:20px_20px]" />
              <div className="relative flex flex-col items-center gap-3">
                <div className="relative w-12 h-12 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-emerald-500/5 border-t-emerald-400/40 animate-spin" style={{ animationDuration: '1.2s' }} />
                  <div className="absolute w-8 h-8 rounded-full border border-teal-500/10 animate-pulse" />
                  <Compass className="w-5 h-5 text-emerald-400/35" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400/40 uppercase font-medium">Mapping Canvas</span>
                  
                </div>
              </div>
            </div>
          )}

          {/* Error placeholder state */}
          {isError && (
            <div className="absolute inset-0 z-10 bg-[#06090d] flex flex-col items-center justify-center p-6 text-center border border-red-500/20">
              <div className="p-3 rounded-full bg-red-500/10 border border-red-500/20 mb-3 text-red-400">
                <Globe className="w-5 h-5 animate-pulse" />
              </div>
              <h4 className="text-xs font-mono font-semibold text-white/90 truncate max-w-full px-2">
                {project.title}
              </h4>
              <p className="text-[10px] text-red-400/60 font-mono mt-1">
                Image unavailable
              </p>
              <span className="text-[9px] text-white/40 mt-3 hover:text-emerald-400 underline transition-colors">
                View record details
              </span>
            </div>
          )}

          <img
            ref={imgRef}
            src={thumbOf(project.image)}
            alt={project.title}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={() => {
              setIsLoaded(true);
            }}
            onError={() => setIsError(true)}
            className={`${
              project.type === "conference" ? "w-full h-full object-cover" : "w-full h-auto"
            } block transition-all duration-1000 ease-out ${
              isLoaded 
                ? "relative opacity-100 scale-100 blur-0" 
                : "absolute inset-0 w-full h-full object-cover opacity-40 scale-[1.05] pointer-events-none blur-xl"
            }`}
          />

          {/* Hover/focus overlay — details revealed on demand, not always-on */}
          {isLoaded && (
            <div className="absolute inset-0 flex flex-col justify-end p-5 bg-gradient-to-t from-[#04090d] via-[#04090d]/75 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black/30 border border-white/10 backdrop-blur-sm absolute top-4 right-4 scale-90 group-hover:scale-100 transition-transform duration-300">
                <Maximize2 className="w-3.5 h-3.5 text-white" />
              </span>

              <TypeBadge type={project.type} />
              <div className="flex items-center gap-2.5 mt-2">
                <h3 className="text-base sm:text-lg font-semibold text-white line-clamp-1">
                  {project.title}
                </h3>
                {project.era === "new" && (
                  <span className="shrink-0 text-[8px] font-mono tracking-widest uppercase px-2 py-0.5 rounded-full border bg-emerald-500/15 border-emerald-500/30 text-emerald-300">
                    New
                  </span>
                )}
              </div>
              <p className="text-xs text-white/70 leading-relaxed font-light mt-1.5 line-clamp-2">
                {project.desc}
              </p>
              <div className="flex items-center justify-between mt-3 text-[10px] font-mono text-white/55">
                <span className="truncate max-w-[60%]">
                  {project.type === "certificate" || project.type === "conference" ? project.issuer : project.software[0] || "—"}
                </span>
                {project.scale && <span>{project.scale}</span>}
                {project.year && <span>{project.year}</span>}
              </div>
            </div>
          )}
        </div>
      </TiltCard>
    </motion.div>
  );
}

const itemVariants = {
  hidden: { opacity: 0, y: 15, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const sectionLabels: Record<ProjectType, string> = {
  map: "Maps",
  certificate: "Certificates",
  conference: "Conferences"
};

function ProjectSection({ type, items, featuredPair, onSelect, visibleLimit, onShowMore }: {
  type: ProjectType;
  items: Project[];
  featuredPair?: [Project, Project];
  onSelect: (p: Project) => void;
  visibleLimit?: number;
  onShowMore?: () => void;
}) {
  if (items.length === 0 && !featuredPair) return null;

  const displayedItems = visibleLimit ? items.slice(0, visibleLimit) : items;
  const hasMore = visibleLimit ? items.length > visibleLimit : false;
  const remainingCount = items.length - (visibleLimit || 0);

  // Cap the column count at the item count so small filtered sets (e.g. just the
  // two Crater Lake maps) sit side-by-side in a real grid row instead of relying
  // on CSS multi-column masonry, which can leave a lone item stacked alone when
  // there are too few items to fill a column meaningfully.
  const maxCols = Math.min(displayedItems.length, 3);
  const gridColsClass =
    maxCols >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" :
    maxCols === 2 ? "sm:grid-cols-2" :
    "";

  return (
    <div className="flex flex-col gap-5">
      <h3 className="text-xs font-mono tracking-widest uppercase text-white/40 px-1">
        {sectionLabels[type]}
      </h3>

      {/* Featured Maps Pair at the beginning of maps: Strictly 2 columns side-by-side, no other maps beside them */}
      {featuredPair && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start w-full"
        >
          <ProjectCard project={featuredPair[0]} onSelect={onSelect} priority={true} />
          <ProjectCard project={featuredPair[1]} onSelect={onSelect} priority={true} />
        </motion.div>
      )}

      {displayedItems.length > 0 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`grid grid-cols-1 ${gridColsClass} gap-6 items-start`}
        >
          <AnimatePresence mode="popLayout">
            {displayedItems.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={onSelect} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {hasMore && onShowMore && (
        <div className="flex justify-center mt-6">
          <motion.button
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onShowMore}
            className="group/btn flex items-center gap-2.5 px-8 py-3.5 bg-gradient-to-r from-emerald-500/10 via-emerald-500/15 to-teal-500/10 hover:from-emerald-500 hover:to-teal-500 border border-emerald-500/30 hover:border-emerald-400 text-emerald-300 hover:text-neutral-950 font-mono text-xs font-bold tracking-wider uppercase rounded-3xl transition-all duration-300 shadow-[0_4px_20px_rgba(16,185,129,0.08)] hover:shadow-[0_0_25px_rgba(52,211,153,0.35)] ring-1 ring-emerald-500/10 hover:ring-emerald-400/30 cursor-pointer"
          >
            <span>Show All (+{remainingCount} Works)</span>
            <ChevronDown className="w-4 h-4 text-emerald-400 group-hover/btn:text-neutral-950 transition-colors duration-300 transform group-hover/btn:translate-y-0.5" />
          </motion.button>
        </div>
      )}
    </div>
  );
}
