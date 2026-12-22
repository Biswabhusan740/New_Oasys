import { useState, useRef, useMemo } from "react";
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from "motion/react";
import {
  Play,
  Calendar,
  Clock,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  X,
  Send,
  Sparkles,
  Download,
  FileText,
} from "lucide-react";
import { WEBINARS, WEBINAR_CATEGORIES } from "../../data/webinars";
import useSiena from "../../common/customHooks/useSiena";

/* ─── Architectural Editorial Palette (Exact Reference Video Match) ─── */
const C = {
  bgPrimary: "#F7F5F1", // Warm bone/paper
  bgSecondary: "#F0EDE7", // Warm cream
  bgAccent: "#EAE8E3", // Warm light stone
  ink: "#141414", // Deep architectural black
  body: "#4A4038", // Warm muted slate/brown body text
  muted: "#7A7060", // Monospace caption tone
  rule: "#D8D0C4", // Hairline 1px border
  blue: "#1657ff",
};

export default function ParallaxWebinarShowcase() {
  const { layer } = useSiena();
  const containerRef = useRef(null);
  const stickyHeaderRef = useRef(null);
  const reduceMotion = useReducedMotion();

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [selectedStatus, setSelectedStatus] = useState("all"); // "all" | "upcoming" | "recorded"

  // Modal States
  const [registeringWebinar, setRegisteringWebinar] = useState(null);
  const [playingVideoWebinar, setPlayingVideoWebinar] = useState(null);
  const [registeredSuccess, setRegisteredSuccess] = useState(false);

  // Parallax Scroll Tracking for Columns
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Staggered vertical scroll translation (Column 2 moves with distinct offset)
  const col1Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-40, 40]);
  const col2Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [60, -60]);
  const col3Y = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-25, 35]);

  // Filter Logic
  const filteredWebinars = useMemo(() => {
    return WEBINARS.filter((w) => {
      const matchCategory =
        selectedCategory === "All Categories" || w.category === selectedCategory;
      const matchStatus =
        selectedStatus === "all" || w.status === selectedStatus;
      return matchCategory && matchStatus;
    });
  }, [selectedCategory, selectedStatus]);

  // Partition into 3 staggered columns matching video frames 00:04 - 00:07
  const [col1Items, col2Items, col3Items] = useMemo(() => {
    const c1 = [];
    const c2 = [];
    const c3 = [];
    filteredWebinars.forEach((item, idx) => {
      if (idx % 3 === 0) c1.push(item);
      else if (idx % 3 === 1) c2.push(item);
      else c3.push(item);
    });
    return [c1, c2, c3];
  }, [filteredWebinars]);

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden py-24 lg:py-36"
      style={{
        backgroundColor: C.bgPrimary,
        color: C.ink,
        borderBottom: `1px solid ${C.rule}`,
      }}
    >
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12">
        {/* ─────────────────────────────────────────────────────────────
            STICKY CENTERED HEADER (EXACT MATCH TO VIDEO FRAMES 00:04 – 00:07)
            "STUDIO HIGHLIGHTS // Designed for creativity and collaboration"
            Remains pinned at the top while the 3 columns scroll beneath.
           ───────────────────────────────────────────────────────────── */}
        <div className="sticky top-20 z-20 pb-8 pt-4 bg-[#F7F5F1]/95 backdrop-blur-sm">
          <div className="max-w-3xl mx-auto text-center">
            <span
              className="font-mono text-xs font-bold uppercase tracking-[0.25em]"
              style={{ color: C.muted }}
            >
              STUDIO HIGHLIGHTS // TECHNICAL SESSIONS
            </span>

            <h2
              className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#141414] leading-[1.12]"
              style={{ letterSpacing: "-0.04em" }}
            >
              Designed for creativity and collaboration
            </h2>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4038] max-w-2xl mx-auto">
              Open engineering architecture, unredacted state case deployments, and hands-on masterclasses with verified source citations.
            </p>
          </div>

          {/* Minimalist Hairline Filter Toolbar (Zero Card Boxes) */}
          <div className="mt-8 flex flex-col gap-4 border-y border-[#D8D0C4] py-4 sm:flex-row sm:items-center sm:justify-between text-xs font-mono">
            {/* Status Filter */}
            <div className="flex flex-wrap items-center gap-6">
              {[
                { id: "all", label: "All Sessions", count: WEBINARS.length },
                {
                  id: "upcoming",
                  label: "Upcoming Live",
                  count: WEBINARS.filter((w) => w.status === "upcoming").length,
                },
                {
                  id: "recorded",
                  label: "On-Demand Archive",
                  count: WEBINARS.filter((w) => w.status === "recorded").length,
                },
              ].map((tab) => {
                const isActive = selectedStatus === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedStatus(tab.id)}
                    className={`pb-1 text-xs transition-colors flex items-center gap-1.5 ${
                      isActive
                        ? "border-b-2 border-[#141414] font-bold text-[#141414]"
                        : "text-[#7A7060] hover:text-[#141414]"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span className="text-[10px] opacity-60">({tab.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Category Dropdown */}
            <div className="flex items-center gap-2">
              <span className="uppercase text-[#7A7060]">Domain:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent font-mono text-xs font-bold text-[#141414] border-b border-[#7A7060] pb-1 focus:outline-none cursor-pointer"
              >
                {WEBINAR_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────────────────
            3-COLUMN STAGGERED UNBOXED LAYOUT (EXACT VIDEO MATCH 00:04 – 00:07)
            - Column 1: Top excerpt text -> Photo -> Title anchored bottom
            - Column 2: Top excerpt text -> Photo -> Title anchored bottom (Offset Parallax)
            - Column 3: Photo at top -> Excerpt text below -> Title anchored bottom
            - ZERO card boxes, ZERO drop shadows, pure editorial elegance
           ───────────────────────────────────────────────────────────── */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          {/* ── COLUMN 1 (Frame 00:04 - 00:05 Pattern) ── */}
          <motion.div style={{ y: col1Y }} className="space-y-16">
            {col1Items.map((webinar) => (
              <VideoRefWebinarColumn
                key={webinar.id}
                webinar={webinar}
                pattern="text-top-photo-bottom"
                onRegister={(w) => {
                  setRegisteringWebinar(w);
                  setRegisteredSuccess(false);
                }}
                onPlayVideo={(w) => setPlayingVideoWebinar(w)}
              />
            ))}
          </motion.div>

          {/* ── COLUMN 2 (Frame 00:05 Pattern - Parallax Offset) ── */}
          <motion.div style={{ y: col2Y }} className="space-y-16 lg:pt-16">
            {col2Items.map((webinar) => (
              <VideoRefWebinarColumn
                key={webinar.id}
                webinar={webinar}
                pattern="text-top-photo-bottom"
                onRegister={(w) => {
                  setRegisteringWebinar(w);
                  setRegisteredSuccess(false);
                }}
                onPlayVideo={(w) => setPlayingVideoWebinar(w)}
              />
            ))}
          </motion.div>

          {/* ── COLUMN 3 (Frame 00:06 - 00:07 Pattern) ── */}
          <motion.div style={{ y: col3Y }} className="space-y-16">
            {col3Items.map((webinar) => (
              <VideoRefWebinarColumn
                key={webinar.id}
                webinar={webinar}
                pattern="photo-top-text-bottom"
                onRegister={(w) => {
                  setRegisteringWebinar(w);
                  setRegisteredSuccess(false);
                }}
                onPlayVideo={(w) => setPlayingVideoWebinar(w)}
              />
            ))}
          </motion.div>
        </div>

        {/* Empty state */}
        {filteredWebinars.length === 0 && (
          <div className="py-24 text-center">
            <p className="font-mono text-sm text-[#7A7060]">
              No sessions match the selected filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory("All Categories");
                setSelectedStatus("all");
              }}
              className="mt-4 border-b border-[#141414] pb-0.5 font-mono text-xs font-bold text-[#141414]"
            >
              Reset Filters &rarr;
            </button>
          </div>
        )}
      </div>

      {/* ─────────────────────────────────────────────────────────────
          REGISTRATION MODAL (FOR UPCOMING SESSIONS)
         ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {registeringWebinar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRegisteringWebinar(null)}
              className="absolute inset-0 bg-black/55 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative z-10 w-full max-w-lg overflow-hidden border border-[#D8D0C4] bg-[#F7F5F1] p-8 shadow-2xl"
            >
              <button
                onClick={() => setRegisteringWebinar(null)}
                className="absolute right-5 top-5 p-2 text-slate-500 hover:text-black transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {!registeredSuccess ? (
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#1657ff]">
                    UPCOMING LIVE MASTERCLASS
                  </span>

                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#141414]">
                    Reserve Seat for Session
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#4A4038]">
                    "{registeringWebinar.title}"
                  </p>

                  <div className="mt-4 flex items-center gap-3 border-y border-[#D8D0C4] py-3 font-mono text-xs text-[#7A7060]">
                    <span>{registeringWebinar.date}, {registeringWebinar.year}</span>
                    <span>&bull;</span>
                    <span>{registeringWebinar.time} ({registeringWebinar.duration})</span>
                  </div>

                  {/* Form */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setRegisteredSuccess(true);
                    }}
                    className="mt-6 space-y-4"
                  >
                    <div>
                      <label className="block font-mono text-[11px] font-bold uppercase text-slate-700">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Srikant Mohapatra"
                        className="mt-1.5 w-full border-b border-[#7A7060] bg-transparent py-2 text-xs text-slate-900 focus:border-[#1657ff] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[11px] font-bold uppercase text-slate-700">
                        Official / Professional Email *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="s.mohapatra@odisha.gov.in"
                        className="mt-1.5 w-full border-b border-[#7A7060] bg-transparent py-2 text-xs text-slate-900 focus:border-[#1657ff] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-[11px] font-bold uppercase text-slate-700">
                          Organization
                        </label>
                        <input
                          type="text"
                          placeholder="State Secretariat"
                          className="mt-1.5 w-full border-b border-[#7A7060] bg-transparent py-2 text-xs text-slate-900 focus:border-[#1657ff] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-[11px] font-bold uppercase text-slate-700">
                          Job Role
                        </label>
                        <input
                          type="text"
                          placeholder="Systems Director"
                          className="mt-1.5 w-full border-b border-[#7A7060] bg-transparent py-2 text-xs text-slate-900 focus:border-[#1657ff] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="oasys-cta oasys-cta--primary mt-4 w-full"
                    >
                      <span>Confirm Free Seat Registration</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-6 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 text-xl font-bold text-[#141414]">
                    Registration Confirmed
                  </h4>
                  <p className="mt-2 text-xs text-[#4A4038] leading-relaxed max-w-sm mx-auto">
                    A calendar invitation with the private live stream link and briefing notes has been dispatched to your email.
                  </p>
                  <button
                    onClick={() => setRegisteringWebinar(null)}
                    className="mt-6 bg-[#141414] px-6 py-2.5 font-mono text-xs font-bold text-white hover:bg-black"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ─────────────────────────────────────────────────────────────
          VIDEO STREAM MODAL (FOR PAST SESSIONS WITH VIDEO)
         ───────────────────────────────────────────────────────────── */}
      <AnimatePresence>
        {playingVideoWebinar && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPlayingVideoWebinar(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative z-10 w-full max-w-4xl overflow-hidden border border-white/20 bg-black text-white shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
                <div className="flex items-center gap-3 font-mono text-xs font-bold text-slate-300">
                  <span>RECORDED MASTERCLASS</span>
                  <span>&bull;</span>
                  <span>{playingVideoWebinar.duration}</span>
                </div>
                <button
                  onClick={() => setPlayingVideoWebinar(null)}
                  className="p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Video Player */}
              <div className="relative aspect-video w-full bg-black">
                <video
                  controls
                  autoPlay
                  src={playingVideoWebinar.videoUrl}
                  className="h-full w-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
              </div>

              {/* Details & Download */}
              <div className="p-6 bg-[#0E1015]">
                <h3 className="text-xl font-bold text-white">
                  {playingVideoWebinar.title}
                </h3>
                <p className="mt-2 text-xs text-slate-300 leading-relaxed max-w-2xl">
                  {playingVideoWebinar.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs font-mono">
                  <span className="text-slate-400">
                    Speaker: {playingVideoWebinar.speaker.name} ({playingVideoWebinar.speaker.role})
                  </span>
                  <button
                    onClick={() =>
                      alert("Session slide deck and technical brief downloaded.")
                    }
                    className="inline-flex items-center gap-2 border-b border-white pb-0.5 font-bold text-white hover:text-blue-300 transition-colors"
                  >
                    <Download className="h-3 w-3" />
                    <span>Download Session Notes &amp; Slides</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SUB-COMPONENT: 3-COLUMN EDITORIAL ITEM (EXACT MATCH TO FRAMES 00:04 – 00:07)
   - Zero card boxing (no cards, no background box)
   - Number index (01, 02, 03)
   - Text description at top
   - Clean rectangular image
   - Title anchored at bottom in bold display typography
   - Minimalist text link CTA (Register vs Watch)
───────────────────────────────────────────────────────────────────────────── */
function VideoRefWebinarColumn({
  webinar,
  pattern,
  onRegister,
  onPlayVideo,
}) {
  const isUpcoming = webinar.status === "upcoming";
  const hasVideo = webinar.hasVideo;

  return (
    <div className="group flex flex-col justify-between">
      {/* ── Pattern 1: Text on Top, Photo in Middle, Title at Bottom (Frames 00:04 & 00:05) ── */}
      {pattern === "text-top-photo-bottom" && (
        <div>
          {/* Number + Category line */}
          <div className="flex items-center justify-between font-mono text-xs text-[#7A7060] pb-2 border-b border-[#D8D0C4]">
            <span className="font-bold text-[#141414]">{webinar.num}</span>
            <span className="uppercase">{webinar.topic}</span>
          </div>

          {/* Excerpt Paragraph at Top (Matching Video 00:04 & 00:05) */}
          <div className="mt-3.5 mb-4">
            <p className="text-xs sm:text-sm leading-relaxed text-[#4A4038]">
              {webinar.description}
            </p>
          </div>

          {/* Photo Frame */}
          <div>
            <VideoRefPhotoFrame
              webinar={webinar}
              hasVideo={hasVideo}
              onPlay={() => onPlayVideo(webinar)}
            />
          </div>

          {/* Bold Title Anchored at Bottom of Column (Matching Video "Material Library", "Collaborative Workspace") */}
          <div className="mt-4">
            <h3 className="text-2xl font-bold tracking-tight text-[#141414] leading-tight group-hover:text-[#1657ff] transition-colors">
              {webinar.title}
            </h3>
          </div>
        </div>
      )}

      {/* ── Pattern 2: Photo on Top, Text Below, Title Anchored (Frames 00:06 & 00:07) ── */}
      {pattern === "photo-top-text-bottom" && (
        <div>
          {/* Number + Category line */}
          <div className="flex items-center justify-between font-mono text-xs text-[#7A7060] pb-2 border-b border-[#D8D0C4]">
            <span className="font-bold text-[#141414]">{webinar.num}</span>
            <span className="uppercase">{webinar.topic}</span>
          </div>

          {/* Photo at Top */}
          <div className="mt-3.5 mb-4">
            <VideoRefPhotoFrame
              webinar={webinar}
              hasVideo={hasVideo}
              onPlay={() => onPlayVideo(webinar)}
            />
          </div>

          {/* Excerpt text */}
          <p className="text-xs sm:text-sm leading-relaxed text-[#4A4038] mb-4">
            {webinar.description}
          </p>

          {/* Bold Title Anchored at Bottom (Matching Video "Design Archive") */}
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-[#141414] leading-tight group-hover:text-[#1657ff] transition-colors">
              {webinar.title}
            </h3>
          </div>
        </div>
      )}

      {/* ── Bottom Date & Action Strip ── */}
      <div className="mt-6 pt-3 border-t border-[#D8D0C4] flex items-center justify-between font-mono text-xs">
        <div className="text-[#7A7060]">
          <span>{webinar.date}</span>
          <span className="mx-1.5">&bull;</span>
          <span>{webinar.time}</span>
        </div>

        {/* Action: New -> Register / Past -> Watch directly (No Registration required) */}
        {isUpcoming ? (
          <button
            onClick={() => onRegister(webinar)}
            className="group/btn inline-flex items-center gap-1 font-bold text-[#141414] hover:text-[#1657ff] transition-colors"
          >
            <span className="border-b border-[#141414] pb-0.5 group-hover/btn:border-[#1657ff]">
              Register seat
            </span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
          </button>
        ) : (
          hasVideo ? (
            <button
              onClick={() => onPlayVideo(webinar)}
              className="group/btn inline-flex items-center gap-1.5 font-bold text-[#141414] hover:text-[#1657ff] transition-colors"
            >
              <Play className="h-3 w-3 fill-current text-[#1657ff]" />
              <span className="border-b border-[#141414] pb-0.5 group-hover/btn:border-[#1657ff]">
                Watch session
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
            </button>
          ) : (
            <button
              onClick={() =>
                alert("Session slides and architecture brief downloaded.")
              }
              className="inline-flex items-center gap-1 text-[#7A7060] hover:text-[#141414] transition-colors"
            >
              <FileText className="h-3 w-3" />
              <span className="border-b border-transparent hover:border-[#141414]">
                View notes
              </span>
            </button>
          )
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   SUB-COMPONENT: PHOTO FRAME (VIDEO VS IMAGE RULE)
   - If video exists: displays a subtle circular play button (Frame 00:07).
   - If video does NOT exist: displays pristine photo only, zero clutter.
───────────────────────────────────────────────────────────────────────────── */
function VideoRefPhotoFrame({ webinar, hasVideo, onPlay }) {
  return (
    <div
      onClick={() => {
        if (hasVideo) onPlay();
      }}
      className={`relative aspect-[16/11] w-full overflow-hidden bg-[#EAE8E3] ${
        hasVideo ? "cursor-pointer group/media" : ""
      }`}
    >
      <img
        src={webinar.thumbnail}
        alt={webinar.title}
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />

      {/* Video Overlay with Circular Play Button (Matching 00:07 in reference video) */}
      {hasVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/10 transition-colors group-hover/media:bg-black/25">
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white bg-black/30 text-white backdrop-blur-sm transition-all duration-300 group-hover/media:scale-110 group-hover/media:bg-white group-hover/media:text-black">
            <Play className="h-4 w-4 fill-current ml-0.5" />
          </div>
        </div>
      )}
    </div>
  );
}
