import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
export function PeopleOCockpit() {
  const [activeTab, setActiveTab] = useState("payroll");
  const [salaryBasic, setSalaryBasic] = useState(65e3);
  const [isSyncing, setIsSyncing] = useState(false);
  const hra = Math.round(salaryBasic * 0.4);
  const specialAllowance = 15e3;
  const gross = salaryBasic + hra + specialAllowance;
  const epf = Math.round(salaryBasic * 0.12);
  const esi = Math.round(gross * 75e-4);
  const tds = Math.round(gross * 0.08);
  const totalDeductions = epf + esi + tds;
  const netPay = gross - totalDeductions;
  const triggerSync = () => {
    setIsSyncing(true);
    setTimeout(() => setIsSyncing(false), 1200);
  };
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-slate-700/80 shadow-2xl overflow-hidden text-white font-sans select-none">
      {
    /* Top Cockpit Bar */
  }
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-slate-300 ml-2 tracking-wide font-mono">
            PEOPLE-O // HCM CONSOLE
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            4,820 Active Staff
          </span>
          <button
    onClick={triggerSync}
    className="text-[11px] font-semibold text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 px-2.5 py-1 rounded border border-sky-500/20 transition-all cursor-pointer"
  >
            {isSyncing ? "Syncing..." : "Sync Biometrics"}
          </button>
        </div>
      </div>

      {
    /* Tab Selectors */
  }
      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "payroll", label: "Precision Payroll Engine" },
    { id: "biometric", label: "Biometric Geofence Radar" },
    { id: "analytics", label: "Workforce Telemetry" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#1657ff] text-white shadow-md shadow-blue-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      {
    /* Interactive Cockpit View Area */
  }
      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "payroll" && <motion.div
    key="payroll"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="space-y-4"
  >
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    Simulated Employee Pay Profile
                  </div>
                  <div className="text-base font-bold text-white flex items-center gap-2 mt-0.5">
                    Senior Systems Architect (Cadre-V)
                    <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono">
                      EMP-9402
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                    Net Take-Home Pay
                  </div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono">
                    ₹{netPay.toLocaleString("en-IN")}
                  </div>
                </div>
              </div>

              {
    /* Interactive Basic Salary Slider */
  }
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between text-xs text-slate-300 font-medium mb-1.5">
                  <span>Adjust Basic Salary (Simulate Deductions)</span>
                  <span className="font-mono text-sky-400 font-bold">₹{salaryBasic.toLocaleString("en-IN")}</span>
                </div>
                <input
    type="range"
    min="30000"
    max="150000"
    step="5000"
    value={salaryBasic}
    onChange={(e) => setSalaryBasic(Number(e.target.value))}
    className="w-full accent-[#1657ff] cursor-pointer"
  />
              </div>

              {
    /* Earnings vs Deductions Breakdown */
  }
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {
    /* Earnings */
  }
                <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400 mb-2 flex items-center justify-between">
                    <span>Gross Earnings</span>
                    <span className="font-mono text-white">₹{gross.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Basic Pay</span>
                      <span className="font-mono">₹{salaryBasic.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">HRA (40%)</span>
                      <span className="font-mono">₹{hra.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Special Allowance</span>
                      <span className="font-mono">₹{specialAllowance.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>

                {
    /* Deductions */
  }
                <div className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-rose-400 mb-2 flex items-center justify-between">
                    <span>Statutory Deductions</span>
                    <span className="font-mono text-white">₹{totalDeductions.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="space-y-1.5 text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">EPF (12% of Basic)</span>
                      <span className="font-mono text-rose-300">-₹{epf.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">ESI Statutory</span>
                      <span className="font-mono text-rose-300">-₹{esi.toLocaleString("en-IN")}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">TDS / Income Tax</span>
                      <span className="font-mono text-rose-300">-₹{tds.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                </div>
              </div>

              {
    /* Compliance & RTGS Bar */
  }
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-900/40 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-slate-300">EPF ECR Challan Format Ready</span>
                </div>
                <span className="text-[11px] font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                  RTGS BULK DIRECT FORMAT
                </span>
              </div>
            </motion.div>}

          {activeTab === "biometric" && <motion.div
    key="biometric"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="space-y-4"
  >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Regional Biometric Geofence Nodes
                </span>
                <span className="text-xs text-emerald-400 font-mono font-bold">
                  98.6% Total Present Today
                </span>
              </div>

              <div className="space-y-2.5">
                {[
    { name: "Bhubaneswar Head Office", total: "1,840 Staff", present: "99.2%", status: "Live Synchronized", color: "text-emerald-400" },
    { name: "Paradeep Port Logistics Center", total: "1,220 Staff", present: "97.8%", status: "Biometric Active", color: "text-emerald-400" },
    { name: "Cuttack Regional Directorate", total: "940 Staff", present: "98.4%", status: "Geofence Locked", color: "text-sky-400" },
    { name: "New Delhi Liaison Office", total: "820 Staff", present: "99.1%", status: "Face ID Verified", color: "text-emerald-400" }
  ].map((node, i) => <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-white">{node.name}</div>
                      <div className="text-[11px] text-slate-400">{node.total}</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono font-bold text-sm ${node.color}`}>{node.present}</div>
                      <div className="text-[10px] text-slate-400">{node.status}</div>
                    </div>
                  </div>)}
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/30 flex items-center justify-between text-xs">
                <span className="text-slate-300">Real-Time Facial Liveness Verification</span>
                <span className="font-mono text-emerald-400 font-bold">0.00% Spoofing Detected</span>
              </div>
            </motion.div>}

          {activeTab === "analytics" && <motion.div
    key="analytics"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.25 }}
    className="space-y-4"
  >
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400">Monthly Retention</div>
                  <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">97.8%</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400">Avg. Tenure</div>
                  <div className="text-lg font-bold text-sky-400 font-mono mt-0.5">3.8 Yrs</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <div className="text-[11px] text-slate-400">Payroll Cycle Time</div>
                  <div className="text-lg font-bold text-white font-mono mt-0.5">&lt; 3.5 Hrs</div>
                </div>
              </div>

              {
    /* Simulated Headcount Trajectory */
  }
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <div className="flex justify-between items-center mb-3 text-xs">
                  <span className="text-slate-300 font-semibold">Headcount Scaling Telemetry (2025–2026)</span>
                  <span className="text-emerald-400 font-mono font-bold">+42% Growth</span>
                </div>
                <div className="flex items-end gap-2 h-28 pt-4">
                  {[
    { q: "Q1", h: "40%", val: "2,840" },
    { q: "Q2", h: "55%", val: "3,310" },
    { q: "Q3", h: "70%", val: "3,980" },
    { q: "Q4", h: "82%", val: "4,450" },
    { q: "Current", h: "100%", val: "4,820", highlight: true }
  ].map((bar, idx) => <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="text-[10px] text-slate-400 font-mono">{bar.val}</span>
                      <div
    style={{ height: bar.h }}
    className={`w-full rounded-t-md transition-all duration-700 ${bar.highlight ? "bg-[#1657ff]" : "bg-slate-700 hover:bg-slate-600"}`}
  />
                      <span className="text-[10px] text-slate-400 font-semibold">{bar.q}</span>
                    </div>)}
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      {
    /* Cockpit Status Footer */
  }
      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          ISO-27001 Certified Infrastructure
        </span>
        <span className="font-mono text-slate-400">OD-SEC-HRMS-NODE-01</span>
      </div>
    </div>;
}
export function SalesOCockpit() {
  const [activeView, setActiveView] = useState("route");
  const [orderValue, setOrderValue] = useState(148500);
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-amber-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-amber-400 ml-2 tracking-wide font-mono">
            SALES-O // FIELD DISPATCH RADAR
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-[11px] font-semibold text-amber-400">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
          142 Reps On Route
        </span>
      </div>

      {
    /* View Switcher */
  }
      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "route", label: "Live GPS Visit Route" },
    { id: "order", label: "Instant Order Entry (DSR)" },
    { id: "selfie", label: "Geo-Selfie Attendance" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveView(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeView === tab.id ? "bg-[#d97706] text-white shadow-md shadow-amber-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeView === "route" && <motion.div
    key="route"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-slate-300">
                  Officer: Rakesh Senapati (Territory: Bhubaneswar North)
                </span>
                <span className="text-xs text-amber-400 font-mono font-bold">14 / 16 Visits Done</span>
              </div>

              {
    /* Route Waypoints */
  }
              <div className="space-y-2.5">
                {[
    { name: "Metro Retail Hub", time: "09:30 AM", status: "Order Placed: \u20B942,000", dist: "0.0 km", verified: true },
    { name: "Apex Hypermarket", time: "11:15 AM", status: "Order Placed: \u20B968,500", dist: "+12.4 km", verified: true },
    { name: "Odisha Central Stores", time: "02:00 PM", status: "Follow-Up Scheduled", dist: "+18.2 km", verified: true },
    { name: "Royal Provisioners", time: "04:15 PM", status: "In Progress (Live)", dist: "+8.2 km", active: true }
  ].map((visit, i) => <div
    key={i}
    className={`p-3 rounded-xl border flex items-center justify-between text-xs ${visit.active ? "bg-amber-950/30 border-amber-500/50 text-white" : "bg-slate-900/80 border-slate-800 text-slate-300"}`}
  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${visit.active ? "bg-amber-400 animate-ping" : "bg-emerald-400"}`} />
                      <div>
                        <div className="font-semibold text-white">{visit.name}</div>
                        <div className="text-[11px] text-slate-400">{visit.status}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xs text-slate-200">{visit.time}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{visit.dist}</div>
                    </div>
                  </div>)}
              </div>

              {
    /* Automatic Travel Allowance Counter */
  }
              <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-400">Total Distance Logged: </span>
                  <span className="font-mono font-bold text-white">38.8 km</span>
                </div>
                <div>
                  <span className="text-slate-400">Auto Travel Allowance: </span>
                  <span className="font-mono font-bold text-emerald-400">₹388.00 (@ ₹10/km)</span>
                </div>
              </div>
            </motion.div>}

          {activeView === "order" && <motion.div
    key="order"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="text-xs font-semibold text-slate-300">
                  DSR Entry: Order #SO-2026-9481
                </span>
                <span className="text-xs text-emerald-400 font-mono font-bold">Offline Sync OK</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Client Store</span>
                  <span className="font-semibold text-white">Apex Wholesale Depots</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Payment Terms</span>
                  <span className="text-sky-400 font-mono">30 Days Net credit</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Order Booking Total</span>
                  <span className="font-bold font-mono text-emerald-400 text-sm">₹{orderValue.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                {[
    { sku: "SKU-994: High-Performance Lubricants (200L)", qty: "12 Drums", price: "\u20B984,000" },
    { sku: "SKU-812: Industrial Hydraulic Fluid (50L)", qty: "20 Pails", price: "\u20B945,000" },
    { sku: "SKU-301: Heavy Duty Grease Cartridges", qty: "50 Units", price: "\u20B919,500" }
  ].map((item, idx) => <div key={idx} className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 flex justify-between items-center">
                    <div>
                      <div className="text-white font-medium">{item.sku}</div>
                      <div className="text-[11px] text-slate-400">Qty: {item.qty}</div>
                    </div>
                    <span className="font-mono text-amber-400 font-bold">{item.price}</span>
                  </div>)}
              </div>

              <div className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-800/40 text-center text-xs text-emerald-300 font-semibold">
                ✓ Order Routed to Warehouse Dispatch & Billing Instantly
              </div>
            </motion.div>}

          {activeView === "selfie" && <motion.div
    key="selfie"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800 p-4 text-center">
                <div className="w-24 h-24 mx-auto rounded-full border-2 border-dashed border-amber-400/80 flex items-center justify-center relative mb-3 bg-slate-800">
                  <span className="text-2xl">👤</span>
                  <div className="absolute inset-0 rounded-full border border-amber-400 animate-ping opacity-30" />
                </div>
                <div className="text-sm font-bold text-white">Geo-Selfie Punch Recorded</div>
                <div className="text-xs text-slate-400 mt-1 font-mono">
                  Coordinates: 20.2961° N, 85.8245° E (Accuracy: 3.2m)
                </div>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Verified Within Permitted Retailer Geofence
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Clock-In Timestamp</div>
                  <div className="text-white font-mono font-bold mt-1">08:58:14 AM</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Device Battery</div>
                  <div className="text-emerald-400 font-mono font-bold mt-1">94% (GPS Active)</div>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-amber-400 font-mono font-semibold">200+ Enterprise Clients Served</span>
        <span className="font-mono text-slate-400">DISPATCH-OS-OD-99</span>
      </div>
    </div>;
}
export function DravyaOCockpit() {
  const [activeTab, setActiveTab] = useState("inventory");
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-emerald-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-emerald-400 ml-2 tracking-wide font-mono">
            DRAVYA-O // INVENTORY CORE MATRIX
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          4 Warehouses Online
        </span>
      </div>

      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "inventory", label: "Stock Visibility Matrix" },
    { id: "barcode", label: "Barcode & GRN Inspection" },
    { id: "reorder", label: "Automated Reorder Engine" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#059669] text-white shadow-md shadow-emerald-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "inventory" && <motion.div
    key="inventory"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="grid grid-cols-3 gap-3 text-center text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Total Stock Value</div>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1">₹14.82 Cr</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Inventory Turnover</div>
                  <div className="text-lg font-bold font-mono text-white mt-1">6.8x / Year</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400 text-[11px]">Stockout Risk</div>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1">0.00%</div>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
    { item: "Industrial Grade Titanium Alloy (Lot 9)", depot: "Warehouse A (Central)", qty: "4,200 kg", health: "92% Optimal", color: "bg-emerald-500" },
    { item: "Microcontroller Chipsets (MCU-X)", depot: "Warehouse B (Electronics)", qty: "18,400 Pcs", health: "88% Optimal", color: "bg-emerald-500" },
    { item: "Polymer Packaging Film (Rolls)", depot: "Warehouse C (Stores)", qty: "420 Rolls", health: "22% Low (Reorder)", color: "bg-amber-500" },
    { item: "High-Tensile Fasteners (Grade 8.8)", depot: "Central Depot", qty: "95,000 Units", health: "95% Optimal", color: "bg-emerald-500" }
  ].map((row, i) => <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-white">{row.item}</div>
                      <div className="text-[11px] text-slate-400">{row.depot}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono font-bold text-white">{row.qty}</div>
                      <div className="flex items-center gap-1.5 justify-end text-[10px] text-slate-300 mt-0.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${row.color}`} />
                        {row.health}
                      </div>
                    </div>
                  </div>)}
              </div>
            </motion.div>}

          {activeTab === "barcode" && <motion.div
    key="barcode"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="relative p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-center overflow-hidden">
                <div className="font-mono text-xs text-emerald-400 mb-2">BARCODE OPTICAL SCANNER ACTIVE</div>
                <div className="w-56 h-16 mx-auto bg-slate-950 rounded border border-slate-800 flex items-center justify-center font-mono text-lg tracking-[0.3em] text-slate-300 relative">
                  ||||| | |||| |||| ||
                  <motion.div
    animate={{ x: [-100, 100, -100] }}
    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    className="absolute top-0 bottom-0 w-0.5 bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.9)]"
  />
                </div>
                <div className="text-xs text-slate-300 mt-2 font-mono">LOT-2026-TITANIUM-BATCH-8821</div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Goods Receipt Note (GRN)</span>
                  <span className="font-mono text-emerald-400 font-bold">GRN-OD-9402</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Quality Inspection (QA/QC)</span>
                  <span className="text-emerald-400 font-semibold">✓ 100% Passed Strict Tolerance</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Bin Location Allocated</span>
                  <span className="font-mono text-white">BAY-04 / RACK-12 / SHELF-C</span>
                </div>
              </div>
            </motion.div>}

          {activeTab === "reorder" && <motion.div
    key="reorder"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/40 text-xs">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-amber-400 uppercase tracking-wide">Automated PO Triggered</span>
                  <span className="font-mono text-slate-300">Safety Threshold: 500 Units</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  Polymer Packaging Film breached reorder mark (420 Units left). Autonomous RFQ generated and dispatched to approved vendor list.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between font-semibold text-white">
                  <span>Vendor: Odisha Packaging Conglomerate</span>
                  <span className="font-mono text-emerald-400">PO #8841-A</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Reorder Quantity: 2,000 Rolls</span>
                  <span>Estimated Arrival: 48 Hours</span>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-emerald-400 font-mono font-semibold">Total Stock Clarity: 100%</span>
        <span className="font-mono text-slate-400">DRAVYA-ERP-NODE-4</span>
      </div>
    </div>;
}
export function InoOCockpit() {
  const [activeTab, setActiveTab] = useState("liveness");
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-cyan-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-cyan-400 ml-2 tracking-wide font-mono">
            INO-O // BIOMETRIC PERIMETER HUD
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-[11px] font-semibold text-cyan-400">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Liveness Engine Online
        </span>
      </div>

      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "liveness", label: "Face Liveness Verification" },
    { id: "geofence", label: "Geofence Boundary Radar" },
    { id: "offline", label: "Offline Punch Buffer" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#0891b2] text-white shadow-md shadow-cyan-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "liveness" && <motion.div
    key="liveness"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              {
    /* Facial Mesh Scanner Simulation */
  }
              <div className="relative rounded-2xl bg-slate-950 border border-cyan-900/60 p-6 text-center overflow-hidden">
                <div className="w-32 h-32 mx-auto rounded-2xl border-2 border-cyan-400/80 relative flex items-center justify-center bg-cyan-950/20">
                  <span className="text-4xl">👨‍💼</span>
                  {
    /* Laser Beam Animation */
  }
                  <motion.div
    animate={{ y: [-50, 50, -50] }}
    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
    className="absolute inset-x-0 h-0.5 bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,1)]"
  />
                  <div className="absolute top-1 left-1 w-2 h-2 border-t-2 border-l-2 border-cyan-400" />
                  <div className="absolute top-1 right-1 w-2 h-2 border-t-2 border-r-2 border-cyan-400" />
                  <div className="absolute bottom-1 left-1 w-2 h-2 border-b-2 border-l-2 border-cyan-400" />
                  <div className="absolute bottom-1 right-1 w-2 h-2 border-b-2 border-r-2 border-cyan-400" />
                </div>
                <div className="mt-3 font-mono text-xs text-cyan-300 font-bold">
                  FACIAL DEPTH MATCH: 99.8% CONFIDENCE
                </div>
              </div>

              {
    /* Liveness Verification Checks */
  }
              <div className="grid grid-cols-3 gap-2.5 text-xs text-center">
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-emerald-400 font-bold">✓ Natural Blink</div>
                  <div className="text-[10px] text-slate-400">Passed (220ms)</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-emerald-400 font-bold">✓ 3D Depth Map</div>
                  <div className="text-[10px] text-slate-400">No Photo Spoof</div>
                </div>
                <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                  <div className="text-emerald-400 font-bold">✓ Micro-Movement</div>
                  <div className="text-[10px] text-slate-400">Live Human</div>
                </div>
              </div>
            </motion.div>}

          {activeTab === "geofence" && <motion.div
    key="geofence"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="font-semibold text-white">Worksite Gate #04 (Designated Perimeter)</span>
                  <span className="text-cyan-400 font-mono font-bold">Radius: 50 Meters</span>
                </div>
                <div className="space-y-1.5 text-slate-300 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Device Distance to Center:</span>
                    <span className="font-mono text-emerald-400 font-bold">14.2 Meters (Inside Boundary)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">GPS Constellation Fix:</span>
                    <span className="font-mono text-white">12 Satellites Locked</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Mock Location Spoofing:</span>
                    <span className="font-mono text-emerald-400 font-bold">Zero Detected (Enforced)</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 text-center text-xs text-emerald-400 font-semibold">
                ✓ Check-In Timestamp Validated & Recorded at Site Server
              </div>
            </motion.div>}

          {activeTab === "offline" && <motion.div
    key="offline"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>Network Connection:</span>
                  <span className="text-amber-400 font-bold">Offline / Remote Works Site</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Encrypted Punch Queue:</span>
                  <span className="font-mono text-white">8 Punches Stored Safely</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Auto-Sync Status:</span>
                  <span className="text-cyan-400">Will auto-upload on 4G/Wi-Fi connection</span>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-cyan-400 font-mono font-semibold">100% Geofenced Integrity</span>
        <span className="font-mono text-slate-400">INO-PUNCH-SEC-01</span>
      </div>
    </div>;
}
export function TaskOCockpit() {
  const [activeTab, setActiveTab] = useState("gantt");
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-indigo-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-indigo-400 ml-2 tracking-wide font-mono">
            TASK-O // SPRINT & GANTT ENGINE
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-[11px] font-semibold text-indigo-400">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Sprint 24: On Track
        </span>
      </div>

      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "gantt", label: "Dynamic Gantt Schedule" },
    { id: "workload", label: "Resource Workload Matrix" },
    { id: "budget", label: "Budget & Milestone EVM" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#4f46e5] text-white shadow-md shadow-indigo-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "gantt" && <motion.div
    key="gantt"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="space-y-3">
                {[
    { task: "Architecture & System Design", progress: "100%", width: "100%", color: "bg-emerald-500", status: "Done" },
    { task: "Backend Microservices & DB API", progress: "85%", width: "85%", color: "bg-indigo-500", status: "In Progress" },
    { task: "Frontend Institutional Portal", progress: "65%", width: "65%", color: "bg-indigo-500", status: "In Progress" },
    { task: "UAT Signoff & Security Audit", progress: "20%", width: "20%", color: "bg-amber-500", status: "Upcoming" }
  ].map((item, idx) => <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-semibold text-white">{item.task}</span>
                      <span className="font-mono text-slate-300">{item.status} ({item.progress})</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                      <div style={{ width: item.width }} className={`h-full rounded-full ${item.color}`} />
                    </div>
                  </div>)}
              </div>

              <div className="p-3 rounded-xl bg-indigo-950/20 border border-indigo-800/30 flex justify-between items-center text-xs">
                <span className="text-slate-300">Critical Path Dependencies:</span>
                <span className="font-mono text-indigo-400 font-bold">Zero Blocking Bottlenecks</span>
              </div>
            </motion.div>}

          {activeTab === "workload" && <motion.div
    key="workload"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4"
  >
              <div className="space-y-2.5 text-xs">
                {[
    { name: "DevOps & Cloud Engineering", load: "78% Capacity", status: "Balanced", color: "text-emerald-400" },
    { name: "Fullstack Product Squad A", load: "84% Capacity", status: "Optimal", color: "text-emerald-400" },
    { name: "Quality Assurance & SecOps", load: "62% Capacity", status: "Available", color: "text-sky-400" },
    { name: "UI/UX Experience Design", load: "72% Capacity", status: "Balanced", color: "text-emerald-400" }
  ].map((team, i) => <div key={i} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-white">{team.name}</div>
                      <div className="text-[11px] text-slate-400">Allocated across 3 major projects</div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono font-bold ${team.color}`}>{team.load}</div>
                      <div className="text-[10px] text-slate-400">{team.status}</div>
                    </div>
                  </div>)}
              </div>
            </motion.div>}

          {activeTab === "budget" && <motion.div
    key="budget"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400">Approved Project Budget</div>
                  <div className="text-lg font-bold font-mono text-white mt-1">₹45,00,000</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-slate-400">Current Spent (EVM 1.06)</div>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1">₹31,40,000</div>
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-indigo-400 font-mono font-semibold">Institutional PM Engine</span>
        <span className="font-mono text-slate-400">TASK-POD-24</span>
      </div>
    </div>;
}
export function MeetaTimeCockpit() {
  const [activeTab, setActiveTab] = useState("agenda");
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-purple-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-purple-400 ml-2 tracking-wide font-mono">
            MEETATIME // BOARDROOM VAULT
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-[11px] font-semibold text-purple-400">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          Quorum Active (7/7)
        </span>
      </div>

      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "agenda", label: "Agenda & Resolutions" },
    { id: "vault", label: "Encrypted Board Pack" },
    { id: "minutes", label: "Draft Minutes & Action Log" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#7c3aed] text-white shadow-md shadow-purple-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "agenda" && <motion.div
    key="agenda"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="font-semibold text-slate-300">248th Board of Directors Meeting</span>
                <span className="text-purple-400 font-mono">Strictly Confidential</span>
              </div>

              <div className="space-y-2.5">
                {[
    { num: "01", title: "Approval of Q3 Audited Financial Statements", status: "Unanimously Passed (7/7)", tag: "Resolved", color: "text-emerald-400" },
    { num: "02", title: "Capex Authorization for Phase 2 Technology Hub", status: "Voting Open (5 In Favor)", tag: "Active", color: "text-purple-400" },
    { num: "03", title: "Review of Internal Audit & Risk Committee Report", status: "Scheduled Discussion (30m)", tag: "Upcoming", color: "text-slate-400" }
  ].map((item, idx) => <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-purple-400 font-bold">{item.num}</span>
                      <div>
                        <div className="font-semibold text-white">{item.title}</div>
                        <div className="text-[11px] text-slate-400">{item.status}</div>
                      </div>
                    </div>
                    <span className={`font-mono text-xs font-bold ${item.color}`}>{item.tag}</span>
                  </div>)}
              </div>
            </motion.div>}

          {activeTab === "vault" && <motion.div
    key="vault"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-white">Board_Pack_Q3_2026_Final.pdf</span>
                  <span className="font-mono text-purple-400">AES-256 Encrypted</span>
                </div>
                <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-slate-400 font-mono">
                  [WATERMARK EMBEDDED: CONFIDENTIAL - FOR EYES OF DIRECTOR #04 ONLY]
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Signoff Verification:</span>
                  <span className="text-emerald-400 font-semibold">✓ Cryptographic Audit Trail Complete</span>
                </div>
              </div>
            </motion.div>}

          {activeTab === "minutes" && <motion.div
    key="minutes"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="text-purple-400 font-bold uppercase tracking-wider">Automated Secretarial Draft</div>
                <p className="text-slate-300 leading-relaxed text-[11px]">
                  Draft minutes compiled automatically from item timings and recorded voting tallies. Ready for Company Secretary review and digital director signoffs.
                </p>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-purple-400 font-mono font-semibold">Statutory Board Integrity</span>
        <span className="font-mono text-slate-400">GOV-SEC-VAULT</span>
      </div>
    </div>;
}
export function VimsOCockpit() {
  const [activeTab, setActiveTab] = useState("matching");
  return <div className="w-full rounded-2xl bg-[#0a0f1d] border border-rose-900/50 shadow-2xl overflow-hidden text-white font-sans select-none">
      <div className="px-5 py-3.5 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-xs font-semibold text-rose-400 ml-2 tracking-wide font-mono">
            VIMS-O // AP INVOICE MATCHING RADAR
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-[11px] font-semibold text-rose-400">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
          Auto-Approval Active
        </span>
      </div>

      <div className="px-5 pt-3 bg-[#0d1424] border-b border-slate-800/80 flex gap-2">
        {[
    { id: "matching", label: "3-Way PO Matching Engine" },
    { id: "ocr", label: "AI OCR Document Extraction" },
    { id: "aging", label: "Cashflow & Aging Radar" }
  ].map((tab) => <button
    key={tab.id}
    onClick={() => setActiveTab(tab.id)}
    className={`px-3.5 py-2 text-xs font-semibold rounded-t-lg transition-all cursor-pointer ${activeTab === tab.id ? "bg-[#e11d48] text-white shadow-md shadow-rose-600/30" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"}`}
  >
            {tab.label}
          </button>)}
      </div>

      <div className="p-5 sm:p-6 min-h-[360px] bg-gradient-to-b from-[#0a0f1d] to-[#070b14]">
        <AnimatePresence mode="wait">
          {activeTab === "matching" && <motion.div
    key="matching"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="font-semibold text-slate-300">
                  Vendor: Tata Steel Processing Systems Ltd
                </span>
                <span className="text-emerald-400 font-mono font-bold">100% Zero Variance</span>
              </div>

              {
    /* 3 Columns Comparison */
  }
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">1. Purchase Order</div>
                  <div className="font-mono text-white font-bold mt-1">PO #4410</div>
                  <div className="text-sky-400 font-mono mt-0.5">₹12,40,000</div>
                  <div className="text-[10px] text-emerald-400 mt-1">✓ Approved</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">2. Goods Receipt</div>
                  <div className="font-mono text-white font-bold mt-1">GRN #991</div>
                  <div className="text-sky-400 font-mono mt-0.5">100% Recv.</div>
                  <div className="text-[10px] text-emerald-400 mt-1">✓ Verified</div>
                </div>

                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">3. Vendor Invoice</div>
                  <div className="font-mono text-white font-bold mt-1">INV #2026-X</div>
                  <div className="text-sky-400 font-mono mt-0.5">₹12,40,000</div>
                  <div className="text-[10px] text-emerald-400 mt-1">✓ Matched</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-800/40 flex justify-between items-center text-xs">
                <span className="text-slate-300">Autonomous Settlement Action:</span>
                <span className="font-mono text-emerald-400 font-bold">Queued for Bulk RTGS Payment</span>
              </div>
            </motion.div>}

          {activeTab === "ocr" && <motion.div
    key="ocr"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2.5">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <span className="font-semibold text-white">OCR Extraction Telemetry</span>
                  <span className="text-rose-400 font-mono font-bold">99.8% Accuracy</span>
                </div>
                <div className="space-y-1.5 text-slate-300 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">GSTIN Identified:</span>
                    <span className="font-mono text-white">21AAACT2940Q1Z5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Invoice Date & Number:</span>
                    <span className="font-mono text-white">18-Nov-2026 / INV-9042</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tax Breakdown (CGST+SGST):</span>
                    <span className="font-mono text-emerald-400 font-bold">₹1,89,152 (18% Verified)</span>
                  </div>
                </div>
              </div>
            </motion.div>}

          {activeTab === "aging" && <motion.div
    key="aging"
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    className="space-y-4 text-xs"
  >
              <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between text-slate-300 mb-1">
                  <span>Early Payment Discount Captured:</span>
                  <span className="font-mono font-bold text-emerald-400">2% Early Bird (₹24,800 saved)</span>
                </div>
                <div className="text-[11px] text-slate-400">
                  Dynamic discounting engine automated payment within 10 days of verified 3-way match.
                </div>
              </div>
            </motion.div>}
        </AnimatePresence>
      </div>

      <div className="px-5 py-2.5 bg-[#0f172a] border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
        <span className="text-rose-400 font-mono font-semibold">Institutional AP Automation</span>
        <span className="font-mono text-slate-400">VIMS-OD-ACC-01</span>
      </div>
    </div>;
}
