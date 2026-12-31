import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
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
