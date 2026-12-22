import { motion } from "motion/react";
import { Accordion, ArrowLink, Reveal, SectionHeading } from "../components/ui";
import { images } from "../data/site";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
import "../enterprise.css";
const CHARCOAL = "#0f1a0f";
const GREEN = "#16a34a";
const EMERALD = "#10b981";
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
const iotServices = [
  { title: "Industrial IoT & SCADA Integration", body: "Connect existing PLC, RTU, and SCADA factory controls to live cloud dashboards using Modbus, OPC-UA, and MQTT for real-time machine tracking.", meta: "Protocols: Modbus RTU/TCP \xB7 OPC-UA \xB7 MQTT \xB7 Profinet \xB7 RS-485 / RS-232" },
  { title: "Smart Water & Lift Irrigation Automation", body: "Control pumps remotely, monitor canal gates, track groundwater levels, and measure water flow with weatherproof field sensors.", meta: "Deployments: Solar Pump Controls \xB7 Ultrasonic Flow Meters \xB7 Depth Sensors \xB7 Remote Starters" },
  { title: "Smart City Sensors & Lighting", body: "City-wide sensor networks for automated streetlights, air quality (PM2.5/PM10), noise levels, and smart waste bins.", meta: "Sensors: Air Quality Index (AQI) \xB7 Smart Streetlights \xB7 Ultrasonic Level Sensors \xB7 LoRaWAN Grids" },
  { title: "Asset Tracking & Fleet Monitoring", body: "GPS and cellular vehicle tracking with live geofences, fuel level sensors, driver safety alerts, and automated trip logs.", meta: "Features: Real-Time GPS/GSM \xB7 CAN-Bus Diagnostics \xB7 Fuel Theft Sensor \xB7 Geofence Triggers" },
  { title: "Edge Computing & Field Gateways", body: "Weatherproof field gateways that process sensor data on-site, spot issues fast, and store readings locally if the network drops.", meta: "Hardware: ARM/x86 Edge Gateways \xB7 Solar Power Units \xB7 IP67 Waterproof Enclosures \xB7 eSIM Dual-Carrier" },
  { title: "IoT Cloud Platform & Alerts", body: "Fast data pipelines built on Apache Kafka, EMQX, and time-series databases (InfluxDB, TimescaleDB) with instant SMS and app alerts.", meta: "Backend: MQTT Broker \xB7 TimescaleDB \xB7 Kafka Event Ingestion \xB7 Webhook & SMS Notifications" }
];
const iotWhyPoints = [
  { title: "Hardware to Cloud Under One Roof", desc: "We select the physical sensors, write device firmware, set up connectivity, and build your cloud dashboard." },
  { title: "Weatherproof Field Hardware", desc: "Sensors tested for tough Indian weather—IP67/IP68 waterproof boxes, surge protection, and solar battery backup." },
  { title: "Reliable Dual-SIM Gateways", desc: "Automatic dual-carrier switching keeps data flowing even in remote rural areas with weak mobile signal." },
  { title: "Proven in Public & Utility Projects", desc: "Real deployments connecting over a thousand rural lift irrigation pumps and city infrastructure assets." }
];
const iotCaseStudies = [
  {
    title: "Odisha Lift Irrigation Corporation (OLIC)",
    scope: "Smart Borewell & Lift Irrigation Monitoring",
    desc: "Added solar-powered remote pump starters and digital power meters to community irrigation sites so farmers and engineers can track water delivery live.",
    impact: "1,200+ Remote Pump Points \xB7 35% Electricity Savings \xB7 Instant Fault SMS Alerts"
  },
  {
    title: "Cuttack Development Authority (CDA)",
    scope: "City Asset & Air Quality Sensor Network",
    desc: "Installed air quality sensors, smart power meters, and live facility monitors across CDA parks, offices, and city zones.",
    impact: "Centralized Civic Dashboard \xB7 28% Energy Reduction \xB7 Real-Time Air Quality Mapping"
  },
  {
    title: "State Water Resources Department",
    scope: "Automated Reservoir & Canal Water Monitoring",
    desc: "Installed ultrasonic water level sensors and automated canal gate monitors to track reservoir levels live and warn early before floods.",
    impact: "Sub-Second Flood Warnings \xB7 100% Automated Logbook \xB7 Remote Gate Monitoring"
  }
];
const iotIndustries = [
  "Irrigation & Water Resources",
  "Smart Cities & Municipalities",
  "Energy & Power Utilities",
  "Manufacturing & Smart Factories",
  "Logistics & Fleet Management",
  "Agriculture & Environment",
  "Mining & Heavy Assets"
];
const iotTimeline = [
  { title: "1. Site Survey & Sensor Planning", body: "Check your equipment, power sources, weather exposure, and mobile signal strength on site." },
  { title: "2. Hardware & Firmware Setup", body: "Pick the right sensors, build weatherproof boxes, load device firmware, and test battery life." },
  { title: "3. Network & Gateway Setup", body: "Configure 4G/eSIM, LoRaWAN, or satellite links with encrypted connections." },
  { title: "4. Cloud Dashboard & Alert Rules", body: "Set up data collection, storage, instant SMS/email alerts, and live web/mobile dashboards." },
  { title: "5. Field Testing & Calibration", body: "Install pilot sensors on site, match readings against manual gauges, and test backup power." },
  { title: "6. Full Rollout & 24/7 Support", body: "Install across all sites, train field staff, and provide ongoing hardware maintenance." }
];
const iotFaqs = [
  { title: "What happens if mobile connectivity fails in remote field locations?", body: "Our field gateways save readings to built-in flash memory with exact timestamps and automatically upload everything once the signal comes back." },
  { title: "Can Oasys retrofit IoT sensors onto older legacy machines and pumps?", body: "Yes. Using clamp-on power sensors, vibration sensors, ultrasonic flow meters, and Modbus links, we monitor older machines without voiding warranties." },
  { title: "How are field IoT devices kept secure against tampering?", body: "Every device uses unique X.509 security certificates, encrypted MQTT over TLS, locked-down debug ports, and signed remote firmware updates." },
  { title: "Does Oasys provide the hardware sensors or only the software?", body: "We deliver the full package: sensor sourcing, weatherproof enclosures, solar power, field installation, and cloud dashboards." }
];
export function IotPage() {
  const submit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`IoT Project enquiry: ${form.get("service")}`);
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
  return <div className="bg-[#f4f3ef] text-[#171a18]">
      {
    /* ── HERO ── */
  }
      <section className="relative min-h-[820px] overflow-hidden bg-[#0f1a0f] text-white">
        <motion.img
    src={images.iot}
    alt="Internet of Things smart connected sensors"
    className="absolute inset-0 h-full w-full object-cover opacity-50"
    initial={{ scale: 1.06 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a120a]/95 via-[#0a120a]/70 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-center items-center text-center py-16 md:py-20">
          <div className="max-w-[1240px] mx-auto text-center flex flex-col items-center">
            <h1 className="hero-title">
              <span className="block text-white">Industrial IoT & Remote Monitoring</span>
              <span className="block text-[#00bbde] mt-1">Connected Sensors & Field Automation</span>
            </h1>
            <p className="mt-8 max-w-3xl mx-auto text-lg leading-8 text-white/70 text-center">
              Connect field equipment to your live dashboard. Oasys builds weatherproof IoT sensors, smart water automation, remote SCADA links, and fleet tracking that work reliably outdoors.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a href="#contact" className="oasys-cta oasys-cta--primary">
                <span>Consult IoT Specialists</span>
                <span className="circle">→</span>
              </a>
              <ArrowLink to="#services" light>Explore 6 IoT Practices</ArrowLink>
              <ArrowLink to="#cases" light>OLIC & CDA Case Studies</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      {
    /* ── FIELD GREEN STAT BAR ── */
  }
      <section className="bg-[#16a34a] py-12 text-[#101411]">
        <div className="shell grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">100k+</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/75">Connected Field Sensors</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">Sub-10ms</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/75">Data Update Speed</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">99.98%</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/75">Edge Gateway Reliability</div>
          </div>
          <div className="border-l-2 border-black/20 pl-6">
            <div className="font-display text-4xl font-bold tracking-tight">24/7</div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-wider text-black/75">Remote Live Monitoring</div>
          </div>
        </div>
      </section>

      {
    /* ── 6 SERVICE ROWS ── */
  }
      <section id="services" className="shell section-space">
        <SectionHeading label="Core practices" title="6 Strategic IoT Engineering Capabilities" />
        <div className="mt-16"><NumberedRows items={iotServices} /></div>
      </section>

      {
    /* ── 4 WHY-POINTS ── */
  }
      <section className="bg-[#0b140b] py-28 text-white md:py-36">
        <div className="shell">
          <SectionHeading label="Why Oasys" title="Engineered for Relentless Field Reliability" light />
          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {iotWhyPoints.map((w, idx) => <div key={w.title} className="border border-white/10 bg-white/[0.03] p-10">
                <span className="font-mono text-xs text-[#16a34a]">ADVANTAGE 0{idx + 1}</span>
                <h3 className="mt-4 text-2xl font-medium text-white">{w.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/60">{w.desc}</p>
              </div>)}
          </div>
        </div>
      </section>

      {
    /* ── 3 CASE STUDIES DARK SECTION WITH OLIC & CDA PROJECTS ── */
  }
      <section id="cases" className="bg-[#080f08] py-28 text-white md:py-36 border-t border-white/10">
        <div className="shell">
          <SectionHeading label="Proven deployments" title="Documented Public Sector IoT Case Studies" light />
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {iotCaseStudies.map((c) => <div key={c.title} className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-8">
                <div>
                  <h3 className="text-xl font-medium text-white">{c.title}: {c.scope}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{c.desc}</p>
                </div>
                <div className="mt-8 border-t border-white/10 pt-4 font-mono text-xs text-[#10b981]">
                  {c.impact}
                </div>
              </div>)}
          </div>
        </div>
      </section>

      {
    /* ── 7 INDUSTRIES ── */
  }
      <section className="shell section-space border-t border-black/10">
        <SectionHeading label="Sectors" title="7 Strategic Sectors Powered by Oasys IoT" />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {iotIndustries.map((ind) => <div key={ind} className="border border-black/10 bg-white p-6 text-center shadow-xs">
              <span className="block text-xs font-semibold text-[#0f1a0f]">{ind}</span>
            </div>)}
        </div>
      </section>

      {
    /* ── 6-STEP DELIVERY TIMELINE ── */
  }
      <section className="shell section-space border-t border-black/10">
        <SectionHeading label="Lifecycle" title="Structured 6-Step IoT Hardware & Cloud Delivery" />
        <div className="mt-16"><NumberedRows items={iotTimeline} /></div>
      </section>

      {
    /* ── CLIENT LOGO TAGS ── */
  }
      <section className="bg-[#0f1a0f] py-16 text-white">
        <div className="shell flex flex-wrap items-center justify-between gap-8 text-center md:text-left">
          <div>
            <div className="text-xl font-medium">Odisha Lift Irrigation Corporation · Cuttack Development Authority · Water Resources Dept</div>
          </div>
          <div className="flex flex-wrap gap-4 font-mono text-xs text-white/60">
            <span className="border border-white/20 px-4 py-2">Modbus Protocol</span>
            <span className="border border-white/20 px-4 py-2">MQTT TLS</span>
            <span className="border border-white/20 px-4 py-2">LoRaWAN</span>
            <span className="border border-white/20 px-4 py-2">IP67 Enclosures</span>
          </div>
        </div>
      </section>

      {
    /* ── FAQ ── */
  }
      <OasysFaqSection
        faqs={iotFaqs}
        subtitle="Clear answers on offline gateway storage, adding sensors to older equipment, and device security."
      />

      {
    /* ── GREEN CONTACT FORM ── */
  }
      <section id="contact" className="shell section-space border-t border-black/10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading label="Get in touch" title="Discuss Your IoT & Remote Monitoring Project" />
            <p className="mt-6 max-w-xl text-base leading-7 text-black/60">
              Want to add remote pump monitoring, smart city sensors, or factory SCADA tracking? Talk with our IoT hardware and software engineers.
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
              <option value="" disabled>Select IoT Practice *</option>
              <option>Smart Lift Irrigation & Water Automation</option>
              <option>Industrial SCADA & PLC Telemetry</option>
              <option>Smart City & Environmental Sensors</option>
              <option>Vehicle Fleet & GPS Tracking</option>
              <option>Custom Industrial Edge Hardware</option>
            </select>
            <textarea
    name="requirements"
    rows={4}
    required
    placeholder="Tell us about the physical site, machinery, number of sensors, and operational objectives *"
    className="border-b border-black/20 bg-transparent py-3 text-sm outline-none transition focus:border-black resize-vertical"
  />
            <button
              type="submit"
              className="mt-4 oasys-cta oasys-cta--primary self-start"
            >
              <span>Request Field Assessment</span>
              <span className="circle">→</span>
            </button>
          </form>
        </div>
      </section>
    </div>;
}
export default IotPage;
