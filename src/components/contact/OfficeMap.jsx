import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DirectionsOutlinedIcon from "@mui/icons-material/DirectionsOutlined";
import OpenInNewOutlinedIcon from "@mui/icons-material/OpenInNewOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import hqCampusImg from "../../assets/images/contact/office-glass-hq.jpg";
import OfficeWorldMap from "./OfficeWorldMap";
import "./OfficeMap.css";

const EASE = [0.22, 1, 0.36, 1];
const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

/* Real OASYS office locations across India (8), South Africa (1), and Australia (1). */
export const OFFICES = [
  {
    id: "bhubaneswar",
    name: "Bhubaneswar",
    stateRegion: "Odisha",
    country: "India",
    group: "india",
    lat: 20.3086,
    lng: 85.8189,
    hq: true,
    address:
      "Block-B, Ground Floor, Fortune Tower, Near XIMB, Bhubaneswar – 751013, Khorda, Odisha, India.",
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
    mapsQuery:
      "Oasys Tech Solutions Private Limited, Fortune Tower, Near XIMB, Bhubaneswar 751013",
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    stateRegion: "Karnataka",
    country: "India",
    group: "india",
    lat: 12.9716,
    lng: 77.5946,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "delhi",
    name: "Delhi",
    stateRegion: "Delhi",
    country: "India",
    group: "india",
    lat: 28.6139,
    lng: 77.209,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "lucknow",
    name: "Lucknow",
    stateRegion: "Uttar Pradesh",
    country: "India",
    group: "india",
    lat: 26.8467,
    lng: 80.9462,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "guwahati",
    name: "Guwahati",
    stateRegion: "Assam",
    country: "India",
    group: "india",
    lat: 26.1445,
    lng: 91.7362,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "patna",
    name: "Patna",
    stateRegion: "Bihar",
    country: "India",
    group: "india",
    lat: 25.5941,
    lng: 85.1376,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "dehradun",
    name: "Dehradun",
    stateRegion: "Uttarakhand",
    country: "India",
    group: "india",
    lat: 30.3165,
    lng: 78.0322,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "ranchi",
    name: "Ranchi",
    stateRegion: "Jharkhand",
    country: "India",
    group: "india",
    lat: 23.3441,
    lng: 85.3096,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "lichtenburg",
    name: "Lichtenburg",
    stateRegion: "South Africa",
    country: "South Africa",
    group: "za",
    lat: -26.152,
    lng: 26.1597,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
  {
    id: "sydney",
    name: "Sydney",
    stateRegion: "Australia",
    country: "Australia",
    group: "au",
    lat: -33.8688,
    lng: 151.2093,
    phone: "+91 674 230 0178",
    email: "info@oasystspl.com",
  },
];

const COUNTRIES = [
  { group: "all", label: "Global" },
  { group: "india", label: "India" },
  { group: "za", label: "South Africa" },
  { group: "au", label: "Australia" },
].map((c) => ({
  ...c,
  count: c.group === "all" ? OFFICES.length : OFFICES.filter((o) => o.group === c.group).length,
}));

const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const placeLabel = (o) =>
  o.country === o.stateRegion ? o.country : `${o.stateRegion}, ${o.country}`;

export default function OfficeMap({ id = "locations" }) {
  const sectionRef = useRef(null);

  const [countryGroup, setCountryGroup] = useState("all")
  const [mode, setMode] = useState("world"); // "world" overview → "street" road map;
  const [activeId, setActiveId] = useState("bhubaneswar");

  const countryOffices = useMemo(
    () => countryGroup === "all" ? OFFICES : OFFICES.filter((o) => o.group === countryGroup),
    [countryGroup]
  );
  const activeCountry = COUNTRIES.find((c) => c.group === countryGroup) || COUNTRIES[0];
  const activeOffice = OFFICES.find((o) => o.id === activeId) || OFFICES[0];

  /* Subtle page-wide scroll parallax */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const prog = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.5 });
  const washA = useTransform(prog, [0, 1], [-50, 50]);
  const washB = useTransform(prog, [0, 1], [45, -45]);
  const headingY = useTransform(prog, [0, 1], [18, -16]);
  const cardY = useTransform(prog, [0, 1], [26, -18]);

  const handleSelectCountry = (group) => {
    setCountryGroup(group);
    if (group === "all") {
      setMode("world");
      return;
    }
    const first = OFFICES.find((o) => o.group === group);
    if (first) setActiveId(first.id);
  };

  const handleSelectOffice = (office) => {
    setCountryGroup(office.group);
    setActiveId(office.id);
  };

  /* Google Maps road view for the selected office (HQ resolves to the exact business) */
  const embedSrc = activeOffice.mapsQuery
    ? `https://maps.google.com/maps?q=${encodeURIComponent(activeOffice.mapsQuery)}&z=16&output=embed`
    : `https://maps.google.com/maps?q=${activeOffice.lat},${activeOffice.lng}&z=12&output=embed`;

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative overflow-x-clip pb-16 pt-12 lg:pb-24 lg:pt-16"
      style={{
        ...HEADING_FONT,
        background: "transparent",
      }}
    >
      {/* Subtle atmospheric parallax washes */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 top-10 h-[440px] w-[440px] rounded-full will-change-transform"
        style={{ y: washA, background: "radial-gradient(circle, rgba(0,133,181,0.12) 0%, rgba(0,133,181,0) 70%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-36 bottom-10 h-[460px] w-[460px] rounded-full will-change-transform"
        style={{ y: washB, background: "radial-gradient(circle, rgba(245,130,32,0.1) 0%, rgba(245,130,32,0) 70%)" }}
      />

      <div className="relative z-10 mx-auto w-[min(1560px,calc(100%-24px))] md:w-[min(1560px,calc(100%-40px))]">
        {/* Section Heading */}
        <motion.div style={{ y: headingY }} className="mx-auto max-w-3xl text-center will-change-transform">
          <span
            aria-hidden="true"
            className="mx-auto mb-4 block h-[3.5px] w-12 rounded-full bg-[#F58220]"
          />
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="m-0 font-bold leading-[1.1] tracking-[-0.02em] text-[#0F2A45]"
            style={{ ...HEADING_FONT, fontSize: "clamp(32px, 3.6vw, 46px)" }}
          >
            Find Our <span style={{ color: "#0085B5" }}>Locations</span>
          </motion.h2>
          <p className="m-0 mt-3 text-[16.5px] leading-relaxed text-[#475569] sm:text-[17.5px]">
            Our presence across India, South Africa and Australia. Pick an office to see it on the map.
          </p>

          {/* Country Filter Pills */}
          <div
            className="mt-7 flex flex-nowrap items-center justify-center gap-2.5 sm:gap-3"
            role="group"
            aria-label="Filter offices by country"
          >
            {COUNTRIES.map((c) => {
              const active = countryGroup === c.group;
              return (
                <button
                  key={c.group}
                  type="button"
                  onClick={() => handleSelectCountry(c.group)}
                  aria-pressed={active}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap px-4 py-2 text-[14px] font-bold transition-all duration-200 sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[14.5px]"
                  style={{
                    borderRadius: 999,
                    border: `1.5px solid ${active ? "#0085B5" : "rgba(15,42,69,0.12)"}`,
                    background: active ? "linear-gradient(180deg, #0092C7 0%, #0077A6 100%)" : "#FFFFFF",
                    color: active ? "#FFFFFF" : "#0F2A45",
                    boxShadow: active
                      ? "0 10px 22px -10px rgba(0,119,166,0.55)"
                      : "0 6px 16px -12px rgba(15,42,69,0.25)",
                  }}
                >
                  <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
                  <span>
                    {c.label} ({c.count})
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main 3-Column Locations Showcase Card */}
        <motion.div
          style={{
            y: cardY,
            background: "linear-gradient(135deg, #EDF6FC 0%, #FFFFFF 50%, #FFF4EA 100%)",
            border: "1px solid rgba(0,133,181,0.18)",
            boxShadow:
              "0 34px 74px -34px rgba(0,133,181,0.22), 0 18px 44px -26px rgba(245,130,32,0.18), inset 0 1px 0 rgba(255,255,255,0.95)",
          }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mt-9 grid grid-cols-1 overflow-hidden rounded-[28px] will-change-transform lg:grid-cols-[290px_minmax(0,1fr)_380px]"
        >
          {/* Left Panel: Office Directory List */}
          <div
            className="flex flex-col border-b border-[#0F2A45]/10 p-4 lg:border-b-0 lg:border-r lg:p-5"
            style={{
              background: "linear-gradient(170deg, #EAF4FC 0%, #F7FBFE 58%, #FFFFFF 100%)",
            }}
          >
            <div className="pb-3.5 pl-1">
              <div className="text-[18px] font-bold leading-snug text-[#0F2A45]">
                {countryGroup === "all" ? "All Our Offices" : `Our Offices in ${activeCountry.label}`}
              </div>
              <div className="mt-0.5 text-[13px] font-normal text-[#64748B]">
                {countryOffices.length}{" "}
                {countryOffices.length === 1 ? "Location" : "Locations"}
              </div>
            </div>

            <ul className="oasys-office-list m-0 flex list-none flex-col gap-1 p-0 lg:max-h-none">
              {countryOffices.map((office) => {
                const isSelected = office.id === activeId;
                return (
                  <li key={office.id} className="m-0 p-0">
                    <button
                      type="button"
                      onClick={() => handleSelectOffice(office)}
                      aria-pressed={isSelected}
                      className="flex w-full cursor-pointer items-center gap-2.5 border-0 text-left transition-all duration-200"
                      style={{
                        padding: "9px 10px",
                        borderRadius: 12,
                        background: isSelected
                          ? "linear-gradient(95deg, rgba(0,133,181,0.14) 0%, rgba(245,130,32,0.10) 100%)"
                          : "transparent",
                        boxShadow: isSelected
                          ? "inset 0 0 0 1px rgba(0,133,181,0.18)"
                          : "none",
                      }}
                    >
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full"
                        style={{
                          background: isSelected ? "rgba(245,130,32,0.14)" : "rgba(15,42,69,0.06)",
                          color: isSelected ? "#F58220" : "#475569",
                        }}
                      >
                        <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="whitespace-nowrap text-[14.5px] font-bold leading-tight text-[#0F2A45]">
                          {office.name}
                        </div>
                        <div className="mt-0.5 whitespace-nowrap text-[12px] font-normal leading-tight text-[#64748B]">
                          {office.hq
                            ? `${office.stateRegion} (Head Office)`
                            : office.stateRegion}
                        </div>
                      </div>
                      <ChevronRightIcon
                        sx={{
                          fontSize: 18,
                          color: isSelected ? "#0085B5" : "#94A3B8",
                          transform: isSelected ? "translateX(2px)" : "none",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Center Panel: world overview, then the Google road map once an office is picked */}
          <div className="relative min-h-[420px] overflow-hidden bg-[#e1e9f1] lg:min-h-[560px]">
            {mode === "world" ? (
              <OfficeWorldMap
                offices={OFFICES}
                activeId={activeId}
                countryGroup={countryGroup}
                onSelectCountry={handleSelectCountry}
                onSelectOffice={(id) => {
                  const o = OFFICES.find((x) => x.id === id);
                  if (o) handleSelectOffice(o);
                }}
              />
            ) : (
              <iframe
                key={activeOffice.id}
                title={`Map of OASYS ${activeOffice.name} office`}
                src={embedSrc}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="oasys-map-frame absolute inset-0 h-full w-full border-0"
              />
            )}

            {/* Zoom: in = aerial street view of the selected office, out = back to the world map */}
            <div className="absolute bottom-4 right-4 z-10 flex flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_22px_-8px_rgba(15,42,69,0.45)] ring-1 ring-[#0F2A45]/10">
              <button
                type="button"
                onClick={() => setMode("street")}
                disabled={mode === "street"}
                aria-label={`Zoom in to ${activeOffice.name}`}
                title={`Zoom in to ${activeOffice.name}`}
                className="grid h-10 w-10 cursor-pointer place-items-center border-0 bg-transparent text-[#0F2A45] transition-colors hover:bg-[#EAF4FB] hover:text-[#0085B5] disabled:cursor-default disabled:text-[#0F2A45]/30 disabled:hover:bg-transparent"
              >
                <AddIcon sx={{ fontSize: 20 }} />
              </button>
              <span className="h-px bg-[#0F2A45]/10" />
              <button
                type="button"
                onClick={() => setMode("world")}
                disabled={mode === "world"}
                aria-label="Zoom out to world map"
                title="Zoom out to world map"
                className="grid h-10 w-10 cursor-pointer place-items-center border-0 bg-transparent text-[#0F2A45] transition-colors hover:bg-[#EAF4FB] hover:text-[#0085B5] disabled:cursor-default disabled:text-[#0F2A45]/30 disabled:hover:bg-transparent"
              >
                <RemoveIcon sx={{ fontSize: 20 }} />
              </button>
            </div>
          </div>

          {/* Right Panel: Selected Office Details Card */}
          <div
            className="flex flex-col border-t border-[#0F2A45]/10 lg:border-l lg:border-t-0"
            style={{
              background: "linear-gradient(155deg, #FFFFFF 0%, #FFF6ED 58%, #EAF4FC 100%)",
            }}
          >
            {/* Office photo: inset, 56px corners, fading softly into the card */}
            <div className="shrink-0 p-4 pb-0 lg:p-5 lg:pb-0">
              <div
                className="relative h-[210px] w-full overflow-hidden bg-[#E8F1F8]"
                style={{ borderRadius: 56 }}
              >
                <img
                  src={hqCampusImg}
                  alt="OASYS Corporate Office"
                  className="h-full w-full object-cover"
                  style={{
                    objectPosition: "50% 45%",
                    maskImage:
                      "linear-gradient(to bottom, #000000 0%, #000000 58%, rgba(0,0,0,0.55) 82%, rgba(0,0,0,0.18) 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, #000000 0%, #000000 58%, rgba(0,0,0,0.55) 82%, rgba(0,0,0,0.18) 100%)",
                  }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Tight, clear editorial hierarchy — no horizontal divider */}
            <div className="flex flex-1 flex-col px-6 pb-7 pt-6 lg:px-8">
              <div>
                <h3 className="m-0 text-[24px] font-bold leading-[1.12] tracking-[-0.015em] text-[#0F2A45]">
                  {activeOffice.name}
                </h3>
                <p className="m-0 mt-0.5 text-[13.5px] font-normal leading-tight text-[#5B6B7C]">
                  {placeLabel(activeOffice)}
                  {activeOffice.hq && (
                    <>
                      {" "}
                      <span className="text-[#F58220]">•</span>{" "}
                      <span className="font-bold text-[#0085B5]">Head Office</span>
                    </>
                  )}
                </p>
              </div>

              {/* Compact contact info rows with MUI icons (no horizontal divider) */}
              <div className="mt-6 grid gap-5 text-[13.5px] leading-snug text-[#334155]">
                <div className="flex items-start gap-3.5">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                    style={{ background: "rgba(0,133,181,0.1)", color: "#0085B5" }}
                  >
                    <LocationOnOutlinedIcon sx={{ fontSize: 16 }} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.04em] leading-none text-[#64748B]">
                      Address
                    </div>
                    <div className="mt-1 text-[14px] leading-[1.5] text-[#0F2A45]">
                      {activeOffice.address
                        ? activeOffice.address
                        : `${activeOffice.name}, ${placeLabel(activeOffice)}`}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                    style={{ background: "rgba(245,130,32,0.12)", color: "#D96B10" }}
                  >
                    <PhoneOutlinedIcon sx={{ fontSize: 16 }} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.04em] leading-none text-[#64748B]">
                      Phone
                    </div>
                    <a
                      href={`tel:${activeOffice.phone.replace(/\s+/g, "")}`}
                      className="mt-1 block text-[14px] font-bold leading-tight no-underline transition-colors hover:text-[#0085B5]"
                      style={{ color: "#0F2A45" }}
                    >
                      {activeOffice.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                    style={{ background: "rgba(0,133,181,0.1)", color: "#0085B5" }}
                  >
                    <EmailOutlinedIcon sx={{ fontSize: 16 }} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-bold uppercase tracking-[0.04em] leading-none text-[#64748B]">
                      Email
                    </div>
                    <a
                      href={`mailto:${activeOffice.email}`}
                      className="mt-1 block text-[14px] font-bold leading-tight no-underline transition-colors hover:text-[#0085B5]"
                      style={{ color: "#0F2A45" }}
                    >
                      {activeOffice.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Actions: stacked, full width, never overflow the card */}
              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={mapsUrl(
                    activeOffice.mapsQuery ||
                      `${activeOffice.name}, ${placeLabel(activeOffice)}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 no-underline transition-all hover:opacity-95"
                  style={{
                    height: 48,
                    padding: "0 20px",
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "#fff",
                    borderRadius: 999,
                    background: "linear-gradient(180deg, #FF9436 0%, #F58220 100%)",
                    boxShadow: "0 10px 22px -10px rgba(245,130,32,0.65)",
                  }}
                >
                  <OpenInNewOutlinedIcon sx={{ fontSize: 16 }} />
                  <span>Open in Google Maps</span>
                </a>

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                    activeOffice.mapsQuery || `${activeOffice.lat},${activeOffice.lng}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#0F2A45]/15 bg-white no-underline transition-colors hover:border-[#0085B5] hover:text-[#0085B5]"
                  style={{
                    height: 48,
                    padding: "0 20px",
                    fontSize: 14,
                    fontWeight: 700,
                    lineHeight: 1,
                    color: "#0F2A45",
                    borderRadius: 999,
                  }}
                >
                  <DirectionsOutlinedIcon sx={{ fontSize: 17, color: "#0085B5" }} />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
