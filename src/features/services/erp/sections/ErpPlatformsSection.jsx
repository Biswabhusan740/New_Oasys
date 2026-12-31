import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { platforms, platformsContent } from "../erp.data";
import { FadeUp } from "../components/ErpFadeUp";

const NAVY = "#0b1324";

export function PlatformsSection() {
  const [activePlatform, setActivePlatform] = useState(0);
  const current = platforms[activePlatform];

  return (
    <section
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: NAVY }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(0, 133, 184, 0.18) 0%, transparent 50%)"
        }}
      />

      <div className="relative z-10 mx-auto w-[min(1240px,calc(100%-3rem))]">
        <FadeUp>
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {platformsContent.heading}
            </h2>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed m-0">
              {platformsContent.intro}
            </p>
          </div>
        </FadeUp>

        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {platforms.map((p, i) => {
            const isActive = activePlatform === i;
            return (
              <button
                key={p.name}
                type="button"
                onClick={() => setActivePlatform(i)}
                style={{ borderRadius: "9999px" }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 ${isActive
                    ? "bg-[#0085B8] text-white shadow-lg"
                    : "bg-white/[0.06] text-slate-300 border border-white/15 hover:bg-white/[0.12] hover:text-white"
                  }`}
              >
                {p.name}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] lg:grid-cols-12 items-center"
          >
            <div className="p-8 sm:p-12 lg:col-span-7">
              <h3
                className="text-2xl sm:text-4xl font-bold text-white mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {current.name}
              </h3>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
                {current.body}
              </p>
              <Link
                to={current.path}
                className="oasys-cta oasys-cta--primary"
              >
                <span>{platformsContent.ctaPrefix}{current.name}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="h-64 sm:h-80 lg:h-full lg:col-span-5 overflow-hidden bg-slate-900">
              <img
                src={resolveAsset(platformsContent.image)}
                alt={current.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
