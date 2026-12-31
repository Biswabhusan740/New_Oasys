import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
