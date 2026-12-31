import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
