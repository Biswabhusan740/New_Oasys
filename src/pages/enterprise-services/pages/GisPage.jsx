import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ChevronRight } from "lucide-react";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import OasysBrandFadeCard from "../../../components/common/OasysBrandFadeCard";
import ProductWorkflowFlow from "../../../components/products/ProductWorkflowFlow";
import GisOrbitalHero from "../components/GisDotGlobeHero";
import { Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import gisImg from "../../../assets/images/customer-success/gis-intelligence.webp";
import smartGovImg from "../../../assets/images/customer-success/smart-government.webp";
import mfgImg from "../../../assets/images/customer-success/manufacturing.webp";
import cityImg from "../../../assets/images/journey/journey-city.jpg";
import dashImg from "../../../assets/images/journey/journey-dashboard.jpg";
import govImg from "../../../assets/images/journey/journey-government.jpg";
import cloudImg from "../../../assets/images/journey/journey-cloud.jpg";
import officeImg from "../../../assets/images/journey/journey-office.jpg";
import gisBento01 from "../../../assets/images/gis-bento/gis-01.webp";
import gisBento02 from "../../../assets/images/gis-bento/gis-02.webp";
import gisBento03 from "../../../assets/images/gis-bento/gis-03.webp";
import gisBento04 from "../../../assets/images/gis-bento/gis-04.webp";
import gisBento05 from "../../../assets/images/gis-bento/gis-05.webp";
import gisBento06 from "../../../assets/images/gis-bento/gis-06.webp";
import gisBento07 from "../../../assets/images/gis-bento/gis-07.webp";
import gisBento08 from "../../../assets/images/gis-bento/gis-08.webp";
import gisBento09 from "../../../assets/images/gis-bento/gis-09.webp";
import gisBento10 from "../../../assets/images/gis-bento/gis-10.webp";
import "../enterprise.css";

const GIS_BENTO_IMAGES = [
  gisBento01,
  gisBento02,
  gisBento03,
  gisBento04,
  gisBento05,
  gisBento06,
  gisBento07,
  gisBento08,
  gisBento09,
  gisBento10,
];

const GIS_BENTO_SPANS = [
  "md:col-span-2 lg:col-span-7 lg:row-span-2", // 01 BIG
  "lg:col-span-5", // 02
  "lg:col-span-5", // 03
  "lg:col-span-4", // 04
  "lg:col-span-4", // 05
  "lg:col-span-4", // 06
  "lg:col-span-5", // 07
  "md:col-span-2 lg:col-span-7 lg:row-span-2", // 08 BIG
  "lg:col-span-5", // 09
  "md:col-span-2 lg:col-span-12", // 10 WIDE
];

/* Same design system as the AI page: alternating light surfaces, ink headings,
   slate body copy, bordered photographic windows with parallax, sticky-photo + index lists.
   GIS keeps its own green accent. */
const C = {
  white: "#ffffff",
  ivory: "#fbf9f5",
  porcelain: "#f5efe6",
  slateMist: "#f0f4f9",
  ink: "#111420",
  body: "#475569",
  muted: "#7c8497",
  rule: "#e2dcce",
  green: "#2f6b43",
  greenDeep: "#0d2416",
  lime: "#d8db4c",
};
const U = (id, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=85`;
const PH = {
  drone: U("1473968512647-3e447244af8f"),
  droneSky: U("1524143986875-3b098d78b363"),
  aerial: U("1473773508845-188df298d2d1"),
  map: U("1569336415962-a4bd9f69cd83"),
  lake: U("1473448912268-2022ce9509d8"),
};

function ParallaxFrame({ children, distance = 24, className = "" }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 55, damping: 24, mass: 0.65 });
  const y = useTransform(smooth, [0, 1], [-distance, distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y, willChange: "transform" }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

function ScrollReveal({ children, delay = 0, y = 26, className = "" }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* Sticky photo window that swaps image + caption as the active item changes */
function PhotoWindow({ items, active, height = 420 }) {
  return (
    <ParallaxFrame distance={22} className="relative overflow-hidden rounded-2xl border border-[#e2dcce] bg-white shadow-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.35 }}
          className="relative w-full overflow-hidden"
          style={{ height }}
        >
          <img src={items[active].image} alt={items[active].alt || items[active].title} className="h-full w-full scale-[1.06] object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111420]/85 via-[#111420]/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white">
            <h4 className="m-0 text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>
              {items[active].title}
            </h4>
          </div>
        </motion.div>
      </AnimatePresence>
    </ParallaxFrame>
  );
}

const serviceImages = [PH.map, gisImg, PH.drone, dashImg, cloudImg, govImg, cityImg, mfgImg, PH.aerial, PH.lake];
const sectorImages = [cityImg, PH.lake, PH.aerial, mfgImg, PH.drone, PH.droneSky, images.logistics, gisImg, cloudImg, smartGovImg, PH.map, images.port];
export function NumberedRows({ items, light = false }) {
  return <div className={`border-t ${light ? "border-white/20" : "border-black/15"}`}>
      {items.map((item, index) => <Reveal
    key={item.title}
    className={`grid gap-4 border-b py-8 md:grid-cols-[64px_.8fr_1.25fr] ${light ? "border-white/20" : "border-black/15"}`}
  >
          <span className={`text-xs ${light ? "text-white/35" : "text-black/35"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <div>
            <p className={`leading-7 ${light ? "text-white/60" : "text-black/60"}`}>
              {item.body}
            </p>
            {item.meta && <p className={`mt-4 text-xs font-medium leading-5 ${light ? "text-white/45" : "text-black/45"}`}>
                {item.meta}
              </p>}
          </div>
        </Reveal>)}
    </div>;
}
const gisServices = [
  { title: "GIS Mapping & Field Surveying", body: "High-accuracy DGPS, RTK, and total station field surveys to map property boundaries, asset locations, and ground coordinates down to the centimeter.", meta: "Deliverables: Cadastral Surveys \xB7 Topographic Base Maps \xB7 Ground Control Points (GCPs) \xB7 Spatial Ground Truth" },
  { title: "Remote Sensing & Satellite Imagery", body: "Collect and align satellite images to map land use, spot changes over time, and track vegetation or heat across large areas.", meta: "Coverage: LULC Classification \xB7 Temporal Change Detection \xB7 NDVI Vegetation Index \xB7 Thermal Mapping" },
  { title: "LiDAR & Drone Data Processing", body: "Turn 3D LiDAR scans and drone photos into accurate elevation maps (DEM/DSM), contour lines, and 3D terrain models.", meta: "Outputs: 3D Point Clouds \xB7 DEM/DSM/DTM \xB7 Contour Mapping \xB7 Volumetric Stockpile Analysis" },
  { title: "Web GIS Portals & Custom Maps", body: "Interactive web map portals built with React, Leaflet, MapLibre, and OpenLayers so teams and citizens can search locations and view layered map data.", meta: "Technologies: Leaflet \xB7 Mapbox GL \xB7 OpenLayers \xB7 Geoserver \xB7 Vector Tiles \xB7 OGC Standards" },
  { title: "Spatial Database Design & PostGIS", body: "Fast, reliable map databases built on PostgreSQL/PostGIS and Oracle Spatial to handle thousands of simultaneous map lookups.", meta: "Stack: PostgreSQL / PostGIS \xB7 Oracle Spatial \xB7 GeoPackage \xB7 Spatial Indexing (GiST/SP-GiST)" },
  { title: "Land Information & Cadastral Mapping", body: "Digitize paper revenue maps, land records, and plot boundaries for transparent land governance and faster updates.", meta: "Applications: Revenue Land Records \xB7 Parcel Boundary Cadastre \xB7 RoR Geo-tagging \xB7 Encroachment Tracking" },
  { title: "Urban & Regional Master Planning", body: "Map city growth, zoning rules, and utility corridors to help urban planners design smarter infrastructure.", meta: "Focus: Smart City GIS \xB7 Master Plan Zoning \xB7 Infrastructure Corridors \xB7 3D City Models" },
  { title: "Utility & Network Infrastructure Mapping", body: "Map water pipes, power grids, fiber cables, and gas lines so crews can trace faults and leaks quickly.", meta: "Capabilities: Pipe Trace Analytics \xB7 Outage Pinpointing \xB7 Fiber Cable Routes \xB7 Leakage Detection" },
  { title: "Disaster Management & Hazard Modeling", body: "Map flood zones, cyclone paths, fire risks, and evacuation routes to help emergency teams respond faster.", meta: "Capabilities: Flood Inundation Modeling \xB7 Cyclone Path Tracking \xB7 Evacuation Routing \xB7 Risk Zonation" },
  { title: "Environmental & Natural Resource Modeling", body: "Map watersheds, monitor forest cover and coastal zones, and estimate crop yields from satellite and field data.", meta: "Focus: Watershed Delineation \xB7 Forest Canopy Cover \xB7 Catchment Area Runoff \xB7 Mineral Resource Mapping" }
];
const gisWorkflows = [
  { title: "1. Collect Map & Field Data", body: "Gather satellite imagery, aerial LiDAR, drone flights, and RTK ground survey coordinates." },
  { title: "2. Clean & Align Imagery", body: "Fix lens distortion, balance colors, stitch tiles together, and align everything to exact map coordinates." },
  { title: "3. Build the Map Database", body: "Organize map layers, check boundary rules, and load everything into PostGIS." },
  { title: "4. Analyze & Classify Data", body: "Run proximity checks, terrain calculations, and AI-assisted land classification." },
  { title: "5. Build Web GIS Dashboards", body: "Launch fast map tile servers, custom search tools, and easy-to-use map dashboards." },
  { title: "6. Launch, Train & Update", body: "Roll out the system, train your staff, and keep map datasets up to date." }
];
const sectors = [
  "Urban Development",
  "Water Resources & Irrigation",
  "Forestry & Environment",
  "Power & Electrical Utilities",
  "Agriculture & Crop Science",
  "Disaster Management",
  "Transportation & Highways",
  "Mining & Geology",
  "Telecommunications",
  "Municipal Corporations",
  "Cadastral Land Records",
  "Ports & Logistics"
];
const dataTypes = [
  "Shapefiles (.shp)",
  "GeoJSON",
  "KML / KMZ",
  "GeoTIFF",
  "LAS / LAZ LiDAR Point Clouds",
  "PostgreSQL / PostGIS",
  "GeoServer",
  "ArcGIS Enterprise Server",
  "OGC WMS / WFS / WCS",
  "Mapbox Vector Tiles (MVT)",
  "Spatial Indexing (GiST)",
  "Digital Elevation Models (DEM)"
];
const gisFaqs = [
  { title: "What GIS software platforms and open-source stacks does Oasys work with?", body: "We engineer solutions across both leading commercial platforms (Esri ArcGIS Enterprise, ArcGIS Pro) and powerful open-source stacks (PostgreSQL/PostGIS, GeoServer, QGIS, MapServer, MapLibre GL, and OpenLayers), giving clients complete freedom from vendor lock-in." },
  { title: "How accurate are Oasys's drone and LiDAR surveying services?", body: "With RTK/PPK-enabled UAV surveys paired with calibrated Ground Control Points (GCPs), we achieve horizontal and vertical accuracies within 2 to 5 centimeters, suitable for engineering design and cadastral boundaries." },
  { title: "Can GIS maps be integrated with our ERP or CRM platforms?", body: "Yes. We build bi-directional APIs connecting spatial records in PostGIS/ArcGIS with enterprise systems such as SAP, Oracle, and custom e-Governance portals, linking physical assets directly to financial and operational records." },
  { title: "Does Oasys handle state-wide or multi-district GIS deployments?", body: "Yes. Our team has executed state-wide GIS implementations across Odisha including watershed mapping, urban boundary mapping, and public asset geo-tagging across 30 districts." }
];

export function GisPage() {
  const reduceMotion = useReducedMotion();
  const [activeService, setActiveService] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSector, setActiveSector] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reduceMotion]);

  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`GIS enquiry: ${form.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Email: ${form.get("email")}
Organization: ${form.get("company")}
Phone: ${form.get("phone")}

Project Scope:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };

  const serviceItems = gisServices.map((s, i) => ({ ...s, image: GIS_BENTO_IMAGES[i] }));
  const stepItems = gisWorkflows.map((w, i) => ({
    ...w,
    title: w.title.replace(/^\d+\.\s*/, ""),
    image: [PH.map, PH.drone, cloudImg, dashImg, officeImg, govImg][i],
  }));
  const sectorItems = sectors.map((s, i) => ({ title: s, image: sectorImages[i] }));

  return (
    <div
      style={{ backgroundColor: C.ivory, color: C.ink }}
      className="relative min-h-screen selection:bg-[#2f6b43]/15 selection:text-[#2f6b43]"
    >
      {/* ── 01 HERO: Cinematic Orbital Earth Satellite Experience ── */}
      <GisOrbitalHero />

      {/* ── 02 SERVICES: consistent 2-column geospatial fade cards ── */}
      <section
        id="services"
        className="relative bg-[#F5F8FC] py-20 lg:py-24 overflow-x-clip"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h2
                className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                10 <span className="text-[#0085B5]">GIS &amp; Mapping</span> Services
              </h2>
              <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
                From ground-level boundary surveys to satellite land analysis, we handle every step of GIS mapping and web portal setup.
              </p>
            </div>
            <a href="#contact" className="oasys-cta oasys-cta--primary shrink-0 self-start lg:self-auto">
              <span>Talk to a GIS Specialist</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 auto-rows-[280px] sm:auto-rows-[300px] gap-5">
            {serviceItems.map((s, idx) => {
              const isBig = idx === 0 || idx === 7;
              const isWide = idx === 9;
              return (
                <ScrollReveal
                  key={s.title}
                  delay={(idx % 3) * 0.05}
                  className={GIS_BENTO_SPANS[idx]}
                >
                  <article className="group relative h-full w-full overflow-hidden rounded-[24px] bg-[#071324] shadow-[0_18px_48px_-18px_rgba(11,32,57,0.38)] ring-1 ring-inset ring-white/20 transition-[transform,box-shadow,ring-color] duration-500 ease-out transform-gpu [backface-visibility:hidden] hover:-translate-y-1 hover:shadow-[0_28px_64px_-16px_rgba(0,133,181,0.42)] hover:ring-[#38bdf8]/60 isolate">
                    {/* Full-bleed 4K Gemini Image */}
                    <img
                      src={s.image}
                      alt={s.title}
                      loading="lazy"
                      className="block h-full w-full object-cover object-center transition-transform duration-700 ease-out transform-gpu [backface-visibility:hidden] group-hover:scale-105"
                    />

                    {/* Deep Contrast Gradient Scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          isWide
                            ? "linear-gradient(90deg, rgba(4, 12, 24, 0.90) 0%, rgba(4, 12, 24, 0.62) 48%, rgba(4, 12, 24, 0.20) 100%)"
                            : "linear-gradient(180deg, rgba(4, 12, 24, 0.14) 0%, rgba(4, 12, 24, 0.34) 40%, rgba(4, 12, 24, 0.92) 100%)",
                      }}
                    />

                    {/* Glossy Glass Specular Top Edge & Hover Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255, 255, 255, 0.26) 0%, rgba(255, 255, 255, 0.06) 24%, transparent 50%)",
                      }}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    />

                    {/* Content Overlay */}
                    <div
                      className={`absolute inset-0 flex flex-col ${
                        isWide
                          ? "justify-center p-7 sm:p-10 max-w-2xl"
                          : isBig
                          ? "justify-end p-7 sm:p-9"
                          : "justify-end p-6"
                      }`}
                    >
                      <span
                        className="mb-2.5 inline-flex w-fit items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#bae6fd] backdrop-blur-md"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <h3
                        className={`m-0 text-white tracking-tight ${
                          isBig || isWide
                            ? "text-2xl sm:text-3xl lg:text-[32px] leading-tight"
                            : "text-lg sm:text-xl leading-snug"
                        }`}
                        style={{
                          fontFamily: "var(--font-heading)",
                          fontWeight: 600,
                          textShadow: "0 2px 14px rgba(0, 0, 0, 0.55)",
                        }}
                      >
                        {s.title}
                      </h3>

                      <p
                        className={`m-0 mt-2 text-slate-200/95 leading-relaxed ${
                          isBig || isWide
                            ? "text-sm sm:text-[15.5px] max-w-xl"
                            : "text-[13px] sm:text-sm line-clamp-2"
                        }`}
                        style={{ textShadow: "0 1px 10px rgba(0, 0, 0, 0.55)" }}
                      >
                        {s.body}
                      </p>

                      {s.meta && (isBig || isWide) && (
                        <p className="m-0 mt-4 text-xs font-medium text-[#7dd3fc] leading-relaxed">
                          {s.meta}
                        </p>
                      )}
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 03 PROCESS: OASYS ProductWorkflowFlow on deep navy ── */}
      <section id="workflow" className="bg-[#070e18] py-20 lg:py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Our 6-Step <span className="text-[#38bdf8]">GIS Process</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-slate-300">
              A structured delivery path from the first field reading to a live map portal your team keeps up to date.
            </p>
          </ScrollReveal>

          <ProductWorkflowFlow
            steps={stepItems.map((w, idx) => ({
              num: String(idx + 1).padStart(2, "0"),
              title: w.title,
              desc: w.body,
              img: w.image,
            }))}
            activeStep={activeStep}
            onSelectStep={setActiveStep}
            accentColor="#0085B5"
            hideStepLabel
          />
        </div>
      </section>

      {/* ── 04 SECTORS: organized 3×4 geospatial visual card grid ── */}
      <section className="bg-white py-20 lg:py-24 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              12 Sectors Using <span className="text-[#0085B5]">Oasys GIS</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
              Departments and industries that rely on accurate, current maps to plan, build and respond.
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {sectorItems.map((s, idx) => (
              <ScrollReveal key={s.title} delay={(idx % 4) * 0.04} className="h-full">
                <OasysBrandFadeCard
                  image={s.image}
                  alt={s.title}
                  title={s.title}
                  imageHeight="h-32 sm:h-36"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 FORMATS & STANDARDS ── */}
      <section className="bg-[#F5F8FC] py-20 lg:py-24 overflow-x-clip">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="max-w-2xl mb-12">
            <h2
              className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[42px]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Supported Geospatial <span className="text-[#0085B5]">Formats &amp; Standards</span>
            </h2>
            <p className="m-0 mt-3 text-base sm:text-lg leading-relaxed text-[#475569]">
              Works with the spatial databases, imagery formats, servers, and open OGC standards your teams already use.
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {dataTypes.map((dt, i) => (
              <ScrollReveal key={dt} delay={(i % 4) * 0.04} y={14}>
                <div
                  className="h-full flex items-center gap-3 rounded-xl border border-[#DCE3EB] bg-white px-4 py-3.5 text-sm font-semibold text-[#0B2039] shadow-sm transition-all duration-200 hover:border-[#0085B5]/60 hover:shadow-md"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: i % 3 === 2 ? "#F58220" : "#0085B5" }}
                  />
                  <span>{dt}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 06 FAQ ── */}
      <OasysFaqSection
        faqs={gisFaqs}
        subtitle="Clear answers regarding our drone surveying capabilities, spatial database integrations, and satellite imagery processing."
      />

      {
    /* ── CONTACT ── */
  }
      <section id="contact" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading title="Discuss Your Geospatial Project" />
            <p className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Need drone surveying, satellite land tracking, or a custom Web GIS portal? Talk with our GIS team to review your project needs.
            </p>
          </div>
          <form onSubmit={submit} className="grid gap-6">
            <div className="grid gap-6 md:grid-cols-2">
              <input
    name="name"
    required
    placeholder="Your Name *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
              <input
    name="email"
    type="email"
    required
    placeholder="Work Email *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <input
    name="company"
    required
    placeholder="Department / Organization *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
              <input
    name="phone"
    placeholder="Phone Number"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  />
            </div>
            <select
    name="service"
    required
    defaultValue=""
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black"
  >
              <option value="" disabled>Select Primary GIS Service *</option>
              <option>Drone Surveying & LiDAR Mapping</option>
              <option>Satellite Remote Sensing & LULC</option>
              <option>Web GIS Portal & Dashboard Engineering</option>
              <option>Cadastral Land Records & Boundary Survey</option>
              <option>Utility Network Corridor Mapping</option>
              <option>Hazard & Flood Simulation Modeling</option>
            </select>
            <textarea
    name="requirements"
    rows={4}
    required
    placeholder="Tell us about the geographic area, target scale, data formats, and project goals *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black resize-vertical"
  />
            <button
              type="submit"
              className="mt-4 oasys-cta oasys-cta--primary self-start"
            >
              <span>Submit GIS Consultation Request</span>
              <span className="circle">→</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
export default GisPage;
