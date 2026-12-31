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
