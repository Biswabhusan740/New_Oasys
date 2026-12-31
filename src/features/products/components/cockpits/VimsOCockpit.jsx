import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
