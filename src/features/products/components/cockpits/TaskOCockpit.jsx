import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
