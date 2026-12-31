import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
