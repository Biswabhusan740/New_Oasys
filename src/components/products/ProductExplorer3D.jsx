import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Link } from "react-router-dom";
import * as THREE from "three";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
const EXPLORER_PRODUCTS = [
  {
    id: "people-o",
    name: "People-O",
    tagline: "Human Capital Management & Enterprise HRMS",
    domain: "WORKFORCE // HR",
    color: "#1657ff",
    href: "/products/people-o",
    image: "/images/products/parallax-people-o.jpg",
    imageAlt: "People-O workforce dashboard in a modern enterprise office",
    stat: "4,820",
    statLabel: "Active Staff Managed",
    description: "Enterprise HRMS engineered for state departments, hospitals, and large industrial workforces. Features automated biometrics, multi-tier statutory payroll (EPF, ESI, TDS), and grievance redressal.",
    keyCapabilities: [
      "IoT Biometric Device Sync with Zero Spoofing",
      "Automated Tax Deductions & Gratuity Calculation",
      "Employee Self-Service (ESS) Mobile Workflows",
      "Statutory Compliance & Audit Log Vault"
    ],
    deployment: "State Data Center (SDC) Air-Gap or Dedicated VPC"
  },
  {
    id: "dravya-o",
    name: "Dravya-O",
    tagline: "Procurement, Inventory & Supply Chain ERP",
    domain: "SUPPLY CHAIN // INVENTORY",
    color: "#059669",
    href: "/products/dravya-o",
    image: "/images/products/parallax-dravya-o.jpg",
    imageAlt: "Dravya-O inventory and warehouse operations dashboard",
    stat: "30 Districts",
    statLabel: "Silo Depots Monitored",
    description: "End-to-end material tracking system from purchase requisition (PR) to goods received notes (GRN). Eliminates procurement leakage with barcode asset tracking and predictive inventory replenishment.",
    keyCapabilities: [
      "Multi-Depot Real-Time Stock Heatmaps",
      "Predictive Replenishment Based on Lead Time",
      "Automated Requisition to Purchase Order Pipeline",
      "QR & Barcode Goods Verification at Gate"
    ],
    deployment: "Distributed Depot Sync with Offline Resilience"
  },
  {
    id: "sales-o",
    name: "Sales-O",
    tagline: "Revenue Operations & Field Force CRM",
    domain: "CRM // FIELD OPERATIONS",
    color: "#d97706",
    href: "/products/sales-o",
    image: "/images/products/parallax-sales-o.jpg",
    imageAlt: "Sales-O field operations app with route and sales telemetry",
    stat: "12,000+",
    statLabel: "Daily Retail Visits",
    description: "Field sales execution platform optimizing beat route planning, secondary sales orders, distributor inventory, and dynamic commissions across large distribution networks.",
    keyCapabilities: [
      "GPS-Tagged Field Force Beat Tracking",
      "Offline-First Retailer Order Booking Engine",
      "Distributor Stock Levels & Credit Limits",
      "Real-Time Sales Target & Incentive Telemetry"
    ],
    deployment: "High-Throughput Mobile API with Geo-Fencing"
  },
  {
    id: "task-o",
    name: "Task-O",
    tagline: "Workflow & Project Execution Management",
    domain: "PROJECT OPS // SLA",
    color: "#0891b2",
    href: "/products/task-o",
    image: "/images/products/product-parallax-center.jpg",
    imageAlt: "Task-O project operations command center",
    stat: "99.4%",
    statLabel: "SLA Compliance Rate",
    description: "Cross-departmental project execution engine with automated dependency tracking, cryptographic sign-off gates, and multi-tier escalation alerts for mission-critical deadlines.",
    keyCapabilities: [
      "Interactive Gantt & Kanban Dependency Trees",
      "Automated SLA Breach Alarms to Executive Officers",
      "Cryptographic Multi-Stage Approval Gates",
      "Resource Workload Balancing & Timesheet Audits"
    ],
    deployment: "Role-Based Access Control (RBAC) with Audit Trail"
  },
  {
    id: "ino-o",
    name: "Ino-O",
    tagline: "Institutional Innovation & Startup Incubation OS",
    domain: "INCUBATION // VENTURES",
    color: "#7c3aed",
    href: "/products/ino-o",
    image: "/images/products/parallax-ino-o.jpg",
    imageAlt: "Ino-O startup incubation and innovation dashboard",
    stat: "350+",
    statLabel: "Startups Incubated",
    description: "Comprehensive platform powering state innovation missions and university incubation hubs. Manages applicant screening, seed fund disbursements, jury scoring, and mentor networks.",
    keyCapabilities: [
      "Multi-Stage Application Ingestion & Scoring Matrix",
      "Milestone-Linked Seed Grant Fund Ledgers",
      "Mentor-Mentee Telemetry & Session Logging",
      "Patent, Trademark & IPR Portfolio Management"
    ],
    deployment: "State Innovation Portal with Government Sync"
  },
  {
    id: "meetatime",
    name: "MeetaTime",
    tagline: "Cross-Department Scheduling & Visitor Protocol",
    domain: "FACILITIES // PROTOCOL",
    color: "#e11d48",
    href: "/products/meetatime",
    image: "/images/products/iphone-15-pro-meetatime.svg",
    imageAlt: "MeetaTime appointment management app displayed on iPhone 15 Pro devices",
    stat: "< 4 Sec",
    statLabel: "Visitor Check-In Latency",
    description: "Executive meeting room management and high-security visitor reception system. Replaces paper gatebooks with automated QR visitor badges, calendar sync, and occupancy monitoring.",
    keyCapabilities: [
      "Instant WhatsApp & SMS QR Visitor Gate Passes",
      "Boardroom & Conference Room Reservation Engine",
      "Real-Time Hall Occupancy & Display Terminals",
      "Executive VIP Escort Notifications"
    ],
    deployment: "Gatehouse Tablet Check-in with Central Sync"
  },
  {
    id: "vims-o",
    name: "Vims-O",
    tagline: "Vehicle Telematics, Fleet GPS & Asset Dispatch",
    domain: "TELEMATICS // FLEET",
    color: "#4f46e5",
    href: "/products/vims-o",
    image: "/images/products/product-parallax-center.jpg",
    imageAlt: "VIMS-O fleet telemetry command center",
    stat: "2,400+",
    statLabel: "Government Vehicles Tracked",
    description: "Sub-second satellite GPS telematics engine tracking government vehicles, emergency ambulances, and transit fleets. Features automated fuel theft alerts, geofence breaches, and route analytics.",
    keyCapabilities: [
      "Sub-Second Live Satellite Map Telemetry",
      "Instant Geofencing & Unauthorized Diversion Alarms",
      "Fuel Sensor Anti-Siphon Drop Alarms",
      "Driver Behavior Analytics & Scorecards"
    ],
    deployment: "CAN-Bus Hardware Integration with Telemetry Cloud"
  }
];
function Explorer3DItem({
  item,
  index,
  total,
  selectedIndex,
  onSelect
}) {
  const isSelected = selectedIndex === index;
  const meshRef = useRef(null);
  const angleDiff = (index - selectedIndex + total) % total;
  const normalizedDiff = angleDiff > total / 2 ? angleDiff - total : angleDiff;
  const angle = normalizedDiff / total * Math.PI * 2;
  const radius = 3.2;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius - radius + (isSelected ? 0.3 : -0.2);
  const scale = isSelected ? 1.08 : Math.max(0.72, 1 - Math.abs(normalizedDiff) * 0.16);
  useFrame(() => {
    if (!meshRef.current) return;
    meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x, 0.08);
    meshRef.current.position.z = THREE.MathUtils.lerp(meshRef.current.position.z, z, 0.08);
    meshRef.current.scale.set(scale, scale, scale);
  });
  return <group ref={meshRef} position={[x, 0, z]}>
      <Html center distanceFactor={10} transform={false}>
        <button
    type="button"
    onClick={() => onSelect(index)}
    aria-label={`Select ${item.name} in the product explorer`}
    aria-pressed={isSelected}
    className={`cursor-pointer text-left transition-all duration-300 w-[220px] p-4 rounded-xl border bg-white select-none ${isSelected ? "border-[#1657ff] shadow-[0_16px_36px_rgba(22,87,255,0.2)] -translate-y-1" : "border-slate-200/90 shadow-[0_6px_18px_rgba(0,0,0,0.04)] opacity-75 hover:opacity-100"}`}
  >
          <div className="flex items-center justify-between mb-2">
            <span
    className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded"
    style={{ color: item.color, backgroundColor: `${item.color}15` }}
  >
              {item.domain}
            </span>
          </div>
          <h4 className="text-base font-bold text-[#111111]">{item.name}</h4>
          <p className="text-xs text-[#5B6572] line-clamp-1 mt-0.5">{item.tagline}</p>
        </button>
      </Html>
    </group>;
}
export function ProductExplorer3D() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = EXPLORER_PRODUCTS[selectedIndex];
  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + EXPLORER_PRODUCTS.length) % EXPLORER_PRODUCTS.length);
  };
  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % EXPLORER_PRODUCTS.length);
  };
  return <div id="product-explorer-3d" className="w-full bg-[#F7F8FA] border-y border-slate-200/80 py-24 select-none">
      <div className="max-w-6xl mx-auto px-6">
        {
    /* Section Header */
  }
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#1657ff] mb-3">
              SECTION 03 // 3D PRODUCT EXPLORER
            </p>
            <h2 className="text-[clamp(2.2rem,4.4vw,4.2rem)] font-extrabold tracking-tight text-[#111111] leading-tight">
              Interactive Product Orbit.
            </h2>
            <p className="mt-3 text-base text-[#5B6572] max-w-xl">
              Rotate through the sovereign product suite in real-time 3D space. Click any product to inspect its image, architecture and capabilities in-place.
            </p>
          </div>

          {
    /* Carousel Arrows */
  }
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
    onClick={handlePrev}
    aria-label="Previous product"
    className="w-11 h-11 rounded-full border border-slate-300 bg-white hover:border-[#1657ff] text-[#111111] hover:text-[#1657ff] flex items-center justify-center transition-all cursor-pointer shadow-xs"
  >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-mono text-xs font-bold text-[#111111] px-2">
              0{selectedIndex + 1} / 0{EXPLORER_PRODUCTS.length}
            </span>
            <button
    onClick={handleNext}
    aria-label="Next product"
    className="w-11 h-11 rounded-full border border-slate-300 bg-white hover:border-[#1657ff] text-[#111111] hover:text-[#1657ff] flex items-center justify-center transition-all cursor-pointer shadow-xs"
  >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {
    /* 3D Circular Orbit Canvas */
  }
        <div className="w-full h-[280px] sm:h-[320px] bg-white rounded-2xl border border-slate-200/90 shadow-sm relative overflow-hidden mb-8">
          <Canvas camera={{ position: [0, 0.4, 4.4], fov: 42 }}>
            <color attach="background" args={["#FFFFFF"]} />
            <ambientLight intensity={1.1} />
            <directionalLight position={[5, 10, 5]} intensity={1.2} />

            <group position={[0, -0.2, 0]}>
              {EXPLORER_PRODUCTS.map((item, idx) => <Explorer3DItem
    key={item.id}
    item={item}
    index={idx}
    total={EXPLORER_PRODUCTS.length}
    selectedIndex={selectedIndex}
    onSelect={setSelectedIndex}
  />)}
            </group>
          </Canvas>

          {
    /* Orbit Navigation Hint */
  }
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[11px] text-[#5B6572] uppercase tracking-wider flex items-center gap-2 pointer-events-none">
            <span className="w-1.5 h-1.5 rounded-full bg-[#1657ff]" />
            <span>Click any tile to rotate &amp; inspect</span>
          </div>
        </div>

        <div
    role="group"
    aria-label="Select a product image and details"
    className="mb-8 flex gap-2 overflow-x-auto pb-2"
  >
          {EXPLORER_PRODUCTS.map((item, index) => <button
    key={item.id}
    type="button"
    onClick={() => setSelectedIndex(index)}
    aria-label={`Show ${item.name} product image`}
    aria-pressed={selectedIndex === index}
    className={`shrink-0 rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-colors ${selectedIndex === index ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 hover:text-slate-900"}`}
  >
              {item.name}
            </button>)}
        </div>

        {
    /* Natural In-Place Information Panel (No Popups · No Modals) */
  }
        <div className="bg-white rounded-2xl border border-slate-200/90 p-8 sm:p-12 shadow-sm transition-all duration-500">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {
    /* Left Narrative Column */
  }
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span
    className="font-bold uppercase tracking-wider px-2.5 py-1 rounded"
    style={{ color: current.color, backgroundColor: `${current.color}15` }}
  >
                  {current.domain}
                </span>
                <span className="text-[#5B6572]">//</span>
                <span className="text-[#5B6572] font-semibold">{current.deployment}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-[#111111] tracking-tight">
                {current.name}
              </h3>
              <p className="text-lg font-medium text-[#1657ff]">
                {current.tagline}
              </p>
              <p className="text-base text-[#5B6572] leading-relaxed">
                {current.description}
              </p>

              <div className="space-y-2.5 pt-2">
                <p className="font-mono text-xs uppercase tracking-wider text-[#111111] font-bold">
                  Institutional Capabilities:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-[#5B6572]">
                  {current.keyCapabilities.map((cap) => <div key={cap} className="flex items-start gap-2">
                      <span className="oasys-bullet mt-1" aria-hidden="true" />
                      <span>{cap}</span>
                    </div>)}
                </div>
              </div>

              <div className="pt-4">
                <Link
    to={current.href}
    className="oasys-cta oasys-cta--primary group"
  >
                  <span>Launch {current.name} Suite</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {
    /* Right Metric & Architecture Spec Box */
  }
            <div className="lg:col-span-5 bg-[#F7F8FA] rounded-xl border border-slate-200/80 p-8 space-y-6">
              <img
    key={current.id}
    src={current.image}
    alt={current.imageAlt}
    loading="eager"
    decoding="async"
    className={`block w-full rounded-xl border border-slate-200/80 ${current.id === "meetatime" ? "h-auto bg-[#e6e9fb]" : "aspect-video object-cover"}`}
    style={current.id === "meetatime" ? { filter: "saturate(1.35) contrast(1.08) brightness(1.02)" } : void 0}
  />
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#5B6572]">
                  VERIFIED PRODUCTION METRIC
                </p>
                <p className="text-4xl sm:text-5xl font-black text-[#111111] font-mono mt-1">
                  {current.stat}
                </p>
                <p className="text-xs text-[#5B6572] font-mono mt-0.5">
                  {current.statLabel}
                </p>
              </div>

              <div className="border-t border-slate-200 pt-4 space-y-3 font-mono text-xs text-[#5B6572]">
                <div className="flex items-center justify-between">
                  <span>Architecture</span>
                  <span className="text-[#111111] font-bold">Air-Gapped Sovereign</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Audit Trail</span>
                  <span className="text-[#111111] font-bold">Cryptographically Logged</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Deployment SLA</span>
                  <span className="text-[#111111] font-bold">3 - 4 Weeks (Live PoV)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
export default ProductExplorer3D;
