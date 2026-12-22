import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "motion/react";
import {
  Send,
  Mic,
  Database,
  HardHat,
  BarChart3,
  CheckCircle2,
  Play,
  Square,
  ShieldCheck,
  Package,
  Wrench,
  TrendingUp,
  AlertTriangle,
  Volume2,
  Radio,
  Headphones,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─── Sienna Warm Earth Design Tokens ─── */
const S = {
  accent: "#B45309",       // rich burnt sienna
  accentHover: "#92400E",  // deeper sienna
  accentSoft: "#FEF3C7",   // warm amber cream
  accentMid: "#F59E0B",    // golden amber
  sectionBg: "#FFFBF5",    // warm linen
  consoleBg: "#FFFFFF",
  consoleShadow: "0 16px 40px -12px rgba(180,83,9,0.10)",
  cardBg: "#FFF9F0",       // warm parchment
  inputBg: "#FFFBF5",
  borderWarm: "#F5D5A8",   // warm sand border
  borderLight: "#FDE68A",  // light amber line
  responseBg: "#FFFBEB",   // gentle golden mist
  responseBorder: "#FCD34D",
  ink: "#1C1917",          // stone-900 deep earth ink
  body: "#57534E",         // stone-600
  muted: "#78716C",        // stone-500
  badge: "#92400E",        // amber-800
  success: "#15803D",      // earth green
};

/* ─── Enterprise RAG Data ─── */
const ENT_PRESET_QUERIES = [
  {
    label: "SAP Inventory & PO",
    query: "Show inventory turnover ratio and pending purchase orders for Plant 2",
    replyByLang: {
      English:
        "Plant 2 turnover: 5.4× | 12 POs awaiting GM approval totaling ₹48.2L | No raw material stockout risks detected this quarter.",
      Hindi:
        "प्लांट 2 टर्नओवर: 5.4× | 12 PO जीएम अनुमोदन के लिए लंबित, कुल ₹48.2L | इस तिमाही कोई कच्चे माल की कमी का जोखिम नहीं।",
      Odia:
        "ପ୍ଲାଣ୍ଟ 2 ଟର୍ଣ୍ଣଓଭର: 5.4× | 12 PO ଜିଏମ୍ ଅନୁମୋଦନ ପାଇଁ ଅପେକ୍ଷାରତ, ମୋଟ ₹48.2L | ଏହି ତ୍ରୈମାସିକରେ କୌଣସି କଞ୍ଚାମାଲ ଅଭାବ ଜୋଖିମ ନାହିଁ।",
    },
    source: "SAP S/4HANA OData Connector • Read-Only RFC • Plant 2 Module",
  },
  {
    label: "Employee HR Claim",
    query: "Process medical insurance claim procedure for employee ID #4821",
    replyByLang: {
      English:
        "Form T-42 dispatched to registered mobile of Employee #4821. E-card downloaded. Claim submission window: 15 working days from treatment date.",
      Hindi:
        "फॉर्म T-42 कर्मचारी #4821 के पंजीकृत मोबाइल पर भेजा गया। ई-कार्ड डाउनलोड हुआ। दावा जमा अवधि: उपचार तिथि से 15 कार्य दिवस।",
      Odia:
        "ଫର୍ମ T-42 କର୍ମଚାରୀ #4821 ର ପଞ୍ଜୀକୃତ ମୋବାଇଲକୁ ପଠାଯାଇଛି। ଇ-କାର୍ଡ ଡାଉନଲୋଡ ହୋଇଛି। ଦାବି ଦାଖଲ ସମୟସୀମା: ଚିକିତ୍ସା ତାରିଖରୁ 15 କାର୍ଯ୍ୟ ଦିବସ।",
    },
    source: "HRMS Integration • Enterprise Tier-1 SLA • Authenticated Session",
  },
  {
    label: "PPE & Safety Status",
    query: "Current PPE compliance status and safety incidents for Manufacturing Bay 4",
    replyByLang: {
      English:
        "Bay 4 PPE compliance: 98.7% | 1 alert for missing ear defenders in heavy machining cell at 10:42. Supervisor notified. Zero lost-time incidents this shift.",
      Hindi:
        "बे 4 PPE अनुपालन: 98.7% | भारी मशीनिंग सेल में 10:42 पर ईयर डिफेंडर गायब होने का 1 अलर्ट। सुपरवाइज़र को सूचित किया गया। इस शिफ्ट में शून्य समय-हानि दुर्घटनाएँ।",
      Odia:
        "ବେ 4 PPE ଅନୁପାଳନ: 98.7% | ଭାରୀ ମେସିନିଂ ସେଲରେ 10:42 ରେ ଇୟର ଡିଫେଣ୍ଡର ଅନୁପସ୍ଥିତି ପାଇଁ 1ଟି ଆଲର୍ଟ। ସୁପରଭାଇଜରଙ୍କୁ ସୂଚିତ। ଏହି ସିଫ୍ଟରେ ଶୂନ୍ୟ ସମୟ-ହରାଣ ଘଟଣା।",
    },
    source: "Edge Vision Appliance • YOLOv11 PPE Model • Sub-20ms Inference",
  },
];

/* ─── Enterprise Workforce Voice AI Sample Data ─── */
const ENT_VOICE_SAMPLES = [
  {
    id: "maintenance",
    title: "Shopfloor Maintenance Emergency Work Order",
    area: "Heavy Machine Cell B-2",
    duration: "00:04",
    noiseFilter: "-18 dB Industrial Ambient Noise Subtraction",
    confidence: "99.3%",
    spokenByLang: {
      English: "Turbine 3 bearing temperature reached 88 degrees. Dispatch mechanical inspection team and log priority work order.",
      Hindi: "टर्बाइन 3 बेयरिंग का तापमान 88 डिग्री पहुंच गया है। तुरंत मैकेनिकल टीम भेजें और प्राथमिकता वर्क ऑर्डर दर्ज करें।",
      Odia: "ଟର୍ବାଇନ୍ ୩ ବେୟାରିଂ ତାପମାତ୍ରା ୮୮ ଡିଗ୍ରୀରେ ପହଞ୍ଚିଛି। ତୁରନ୍ତ ମେକାନିକାଲ୍ ଟିମ୍ ପଠାନ୍ତୁ ଏବଂ ଜରୁରୀ ୱାର୍କ ଅର୍ଡର ଲଗ୍ କରନ୍ତୁ।",
    },
    responseByLang: {
      English: "Priority SAP Work Order #PM-40912 generated. Alert dispatched to Shift Mechanical Supervisor phone. Inspection scheduled in 15 mins.",
      Hindi: "प्राथमिकता SAP वर्क ऑर्डर #PM-40912 जनरेट किया गया। शिफ्ट सुपरवाइजर को अलर्ट भेजा गया। 15 मिनट में निरीक्षण निर्धारित।",
      Odia: "ଜରୁରୀ SAP ୱାର୍କ ଅର୍ଡର #PM-40912 ସୃଷ୍ଟି ହୋଇଛି। ସିଫ୍ଟ ସୁପରଭାଇଜରଙ୍କୁ ଆଲର୍ଟ ପ୍ରେରଣ। ୧୫ ମିନିଟରେ ଯାଞ୍ଚ ନିର୍ଦ୍ଧାରିତ।",
    },
    erpAction: "SAP PM Work Order Created: #PM-40912 • Plant Maintenance Module",
  },
  {
    id: "warehouse",
    title: "Voice-Assisted Raw Material Inventory Lookup",
    area: "Central Warehouse Dock C",
    duration: "00:03",
    noiseFilter: "-22 dB Warehouse Reverberation Compensation",
    confidence: "99.6%",
    spokenByLang: {
      English: "Check available pallets of Grade-A polymer granules in Warehouse Bay C and confirm reorder threshold.",
      Hindi: "वेयरहाउस बे C में ग्रेड-A पॉलीमर ग्रेन्यूल्स के उपलब्ध पैलेट की जांच करें और पुनः ऑर्डर स्तर बताएं।",
      Odia: "ୱେୟାରହାଉସ୍ ବେ C ରେ ଗ୍ରେଡ୍-A ପଲିମର ଗ୍ରାନୁଲ୍ସର ଉପଲବ୍ଧ ପ୍ୟାଲେଟ୍ ଯାଞ୍ଚ କରନ୍ତୁ।",
    },
    responseByLang: {
      English: "Stock balance: 34 pallets (1,700 kg) on Rack C-04. Reorder threshold is 1,200 kg. Stock status: Normal, no reorder needed.",
      Hindi: "स्टॉक स्थिति: रैक C-04 पर 34 पैलेट (1,700 किग्रा)। पुनः ऑर्डर सीमा 1,200 किग्रा है। स्टॉक स्थिति: सामान्य, कोई कमी नहीं।",
      Odia: "ଷ୍ଟକ୍ ସ୍ଥିତି: ରାକ୍ C-04 ରେ ୩୪ ପ୍ୟାଲେଟ୍ (୧,୭୦୦ କିଗ୍ରା) ମହଜୁଦ। ପୁନଃ ଅର୍ଡର ସୀମା ୧,୨୦୦ କିଗ୍ରା। ଷ୍ଟକ୍ ସ୍ଥିତି: ସ୍ୱାଭାବିକ।",
    },
    erpAction: "SAP Materials Management (MM) Inventory Sync • Real-Time Stock API",
  },
  {
    id: "safety-memo",
    title: "EHS Incident Voice Memo & Escalation",
    area: "Stamping Press Line 1",
    duration: "00:04",
    noiseFilter: "-24 dB Press Line Vibration Acoustic Isolation",
    confidence: "98.9%",
    spokenByLang: {
      English: "Minor hydraulic oil seepage observed near press line 1. Safety barrier placed. Request immediate housekeeping team.",
      Hindi: "प्रेस लाइन 1 के पास मामूली हाइड्रोलिक तेल रिसाव देखा गया। सुरक्षा बैरियर लगाया गया। तत्काल हाउसकीपिंग टीम का अनुरोध।",
      Odia: "ପ୍ରେସ୍ ଲାଇନ୍ ୧ ନିକଟରେ ହାଇଡ୍ରୋଲିକ୍ ଅଏଲ୍ ଲିକ୍ ଦେଖାଗଲା। ସୁରକ୍ଷା ବ୍ୟାରିକେଡ୍ ଲଗାଗଲା। ତୁରନ୍ତ ସଫେଇ ଟିମ୍ ଅନୁରୋଧ।",
    },
    responseByLang: {
      English: "EHS incident logged under Ticket #EHS-8821. Housekeeping team dispatched with absorbent spill kits. Safety compliance intact.",
      Hindi: "EHS घटना टिकट #EHS-8821 के तहत दर्ज की गई। सफाई टीम भेजी गई। सुरक्षा अनुपालन सामान्य।",
      Odia: "EHS ଘଟଣା ଟିକେଟ୍ #EHS-8821 ଲଗ୍ ହୋଇଛି। ସଫେଇ ଟିମ୍ ପ୍ରେରଣ। ସୁରକ୍ଷା ଅନୁପାଳନ ସ୍ୱାଭାବିକ।",
    },
    erpAction: "EHS Incident Logging & Escalation Protocol • Automated Supervisor SMS",
  },
];

const ENT_MODES = [
  { id: "erp", label: "ERP & SAP Copilot", icon: Database },
  { id: "workforce", label: "Workforce Voice AI", icon: Mic },
  { id: "safety", label: "Safety & PPE Vision", icon: HardHat },
  { id: "facility", label: "Asset Intelligence", icon: BarChart3 },
];

const FACILITY_ZONES = [
  {
    id: "bay-4",
    name: "Manufacturing Bay 4",
    metric: "98.7%",
    metricLabel: "PPE Compliance",
    workers: 42,
    status: "Active — Shift A",
    highlight: "1 ear-defender alert resolved",
  },
  {
    id: "dock-3",
    name: "Warehouse Dock 3",
    metric: "24 min",
    metricLabel: "Avg Turnaround",
    workers: 18,
    status: "Normal Throughput",
    highlight: "Forklift path score 92/100",
  },
  {
    id: "campus",
    name: "Corporate Perimeter",
    metric: "100%",
    metricLabel: "All-Clear Status",
    workers: 6,
    status: "Monitored — Zero Dwell",
    highlight: "0 unauthorized entries",
  },
];

const ENT_CAPABILITIES = [
  "Enterprise knowledge and document assistants",
  "Conversational access to SAP and operational databases",
  "Multilingual employee and stakeholder support",
  "Workforce attendance and visitor verification",
  "Industrial PPE and workplace-safety monitoring",
  "Facility, footfall and operational video analytics",
  "Workflow-connected alerts, approvals and escalations",
];

export default function InteractiveEnterpriseShowcase() {
  const sectionRef = useRef(null);
  const [activeMode, setActiveMode] = useState("erp");
  const [language, setLanguage] = useState("English");
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [customInput, setCustomInput] = useState(ENT_PRESET_QUERIES[0].query);
  const [customReply, setCustomReply] = useState(null);
  
  // Voice AI States
  const [selectedVoiceIdx, setSelectedVoiceIdx] = useState(0);
  const [isPlayingVoice, setIsPlayingVoice] = useState(true);
  const [voiceSeconds, setVoiceSeconds] = useState(2);
  const [isSpeakingEnt, setIsSpeakingEnt] = useState(false);

  const [selectedZone, setSelectedZone] = useState(0);
  const [autoApproval, setAutoApproval] = useState(true);

  useEffect(() => {
    const preset = ENT_PRESET_QUERIES[selectedPreset];
    setCustomInput(preset.query);
    setCustomReply(null);
  }, [selectedPreset]);

  // Voice playback timer ticker
  useEffect(() => {
    let interval = null;
    if (isPlayingVoice || isSpeakingEnt) {
      interval = setInterval(() => {
        setVoiceSeconds((prev) => (prev >= 4 ? 1 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlayingVoice, isSpeakingEnt]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".ent-interactive-console",
          { y: 28 },
          {
            y: -28,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  const handleRunQuery = (e) => {
    e.preventDefault();
    const trimmed = customInput.trim();
    if (!trimmed) return;

    const matchedPreset = ENT_PRESET_QUERIES.find(
      (p) => p.query.toLowerCase() === trimmed.toLowerCase()
    );

    if (matchedPreset) {
      setCustomReply({
        text: matchedPreset.replyByLang[language] || matchedPreset.replyByLang.English,
        source: matchedPreset.source,
      });
    } else {
      setCustomReply({
        text: `[${language}] Processed query "${trimmed}" against enterprise knowledge base, SAP connectors and operational databases with role-based access controls.`,
        source: "Enterprise RAG & ERP Integration Pipeline • Live Simulation",
      });
    }
  };

  const handleSpeakEntText = (text) => {
    setIsSpeakingEnt(true);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeakingEnt(false);
      utterance.onerror = () => setIsSpeakingEnt(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeakingEnt(false), 4000);
    }
  };

  const activePreset = ENT_PRESET_QUERIES[selectedPreset];
  const currentResponseText = customReply
    ? customReply.text
    : (activePreset.replyByLang[language] || activePreset.replyByLang.English);
  const currentSourceText = customReply
    ? customReply.source
    : activePreset.source;

  const currentEntVoice = ENT_VOICE_SAMPLES[selectedVoiceIdx];
  const activeZoneObj = FACILITY_ZONES[selectedZone];

  return (
    <section
      ref={sectionRef}
      style={{ background: S.sectionBg }}
      className="border-b border-[#E8DCC8] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Console Column */}
          <div className="order-2 lg:order-1 ent-interactive-console lg:col-span-7">
            <div
              className="rounded-2xl border bg-white p-6 sm:p-8"
              style={{
                borderColor: S.borderWarm,
                boxShadow: S.consoleShadow,
              }}
            >
              {/* Header */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-b pb-5"
                style={{ borderColor: S.borderWarm }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: S.accent }}
                  />
                  <span className="text-sm font-bold" style={{ color: S.ink }}>
                    {activeMode === "workforce"
                      ? "Workforce Voice AI & Shopfloor Speech Studio"
                      : activeMode === "erp"
                      ? "Enterprise Operations & ERP Copilot"
                      : activeMode === "safety"
                      ? "Industrial Safety & PPE Vision Console"
                      : "Asset & Workflow Intelligence Console"}
                  </span>
                </div>

                {/* Language Selector */}
                <div
                  className="inline-flex rounded-xl border p-1"
                  style={{ borderColor: S.borderWarm, background: S.cardBg }}
                >
                  {["English", "Hindi", "Odia"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className="rounded-lg px-3 py-1 text-xs font-semibold transition-colors"
                      style={
                        language === lang
                          ? { background: S.accent, color: "#FFFFFF" }
                          : { color: S.muted }
                      }
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────────
                  MODE: WORKFORCE VOICE AI (DEDICATED SAMPLE AUDIO DATA)
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "workforce" && (
                <div className="mt-6 space-y-6">
                  {/* Sample Voice Scenario Selector */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className="text-xs font-bold uppercase tracking-wider"
                        style={{ color: S.body }}
                      >
                        Select Shopfloor / Workforce Voice Memo:
                      </span>
                      <span
                        className="font-mono text-[11px] font-bold"
                        style={{ color: S.accent }}
                      >
                        Industrial Noise Rejection &bull; SAP PM Hooks
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {ENT_VOICE_SAMPLES.map((item, idx) => {
                        const isSelected = selectedVoiceIdx === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedVoiceIdx(idx);
                              setIsPlayingVoice(true);
                              setVoiceSeconds(1);
                            }}
                            className="rounded-xl border p-3 text-left transition-all"
                            style={
                              isSelected
                                ? {
                                    borderColor: S.accent,
                                    background: S.accentSoft,
                                    color: S.ink,
                                  }
                                : {
                                    borderColor: S.borderWarm,
                                    background: S.cardBg,
                                    color: S.body,
                                  }
                            }
                          >
                            <span
                              className="font-mono text-[9px] font-bold uppercase tracking-wider block"
                              style={{ color: S.accent }}
                            >
                              SCENARIO 0{idx + 1}
                            </span>
                            <h4
                              className="mt-1 text-xs font-bold leading-tight line-clamp-2"
                              style={{ color: S.ink }}
                            >
                              {item.title}
                            </h4>
                            <span
                              className="mt-1 block text-[10px]"
                              style={{ color: S.muted }}
                            >
                              {item.area}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Voice Intake Simulation Card */}
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      borderColor: S.borderWarm,
                      background: S.cardBg,
                    }}
                  >
                    <div
                      className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
                      style={{ borderColor: S.borderWarm }}
                    >
                      <div className="flex items-center gap-2">
                        <Radio
                          className="h-4 w-4 animate-pulse"
                          style={{ color: S.accent }}
                        />
                        <span
                          className="font-mono text-xs font-bold uppercase"
                          style={{ color: S.ink }}
                        >
                          Workforce Speech Intake ({language})
                        </span>
                      </div>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
                        style={{
                          background: S.accentSoft,
                          color: S.badge,
                          border: `1px solid ${S.borderLight}`,
                        }}
                      >
                        CONFIDENCE: {currentEntVoice.confidence}
                      </span>
                    </div>

                    {/* Spoken Query Display */}
                    <div className="mt-4">
                      <span
                        className="text-[10px] font-mono font-bold uppercase block"
                        style={{ color: S.muted }}
                      >
                        Captured Operational Voice Input:
                      </span>
                      <p
                        className="mt-1 text-sm font-bold leading-relaxed"
                        style={{ color: S.ink }}
                      >
                        &ldquo;{currentEntVoice.spokenByLang[language] || currentEntVoice.spokenByLang.English}&rdquo;
                      </p>
                      {language !== "English" && (
                        <p
                          className="mt-1 text-xs italic"
                          style={{ color: S.muted }}
                        >
                          Eng Translation: &ldquo;{currentEntVoice.spokenByLang.English}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Animated Sienna Equalizer Waveform & Playback Controls */}
                    <div
                      className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-3.5"
                      style={{ borderColor: S.borderWarm }}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlayingVoice((prev) => !prev)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-white shadow-sm"
                          style={{ background: S.accent }}
                          aria-label={isPlayingVoice ? "Pause voice stream" : "Play voice stream"}
                        >
                          {isPlayingVoice ? (
                            <Square className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-4 w-4 fill-current ml-0.5" />
                          )}
                        </button>

                        {/* Animated Sienna Sound Waveform */}
                        <div className="flex h-8 items-center gap-1">
                          {[0.35, 0.8, 0.45, 1, 0.65, 0.75, 0.4, 0.9, 0.55, 0.85, 0.3, 0.95, 0.6, 0.8, 0.45, 0.7, 0.35, 0.9, 0.5, 0.65].map(
                            (peak, i) => (
                              <motion.span
                                key={i}
                                animate={
                                  isPlayingVoice
                                    ? { scaleY: [0.2, peak, 0.25] }
                                    : { scaleY: 0.2 }
                                }
                                transition={{
                                  duration: 0.8,
                                  repeat: Infinity,
                                  delay: i * 0.045,
                                  ease: "easeInOut",
                                }}
                                className="h-7 w-1 origin-center rounded-full"
                                style={{ background: S.accent }}
                              />
                            )
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-right">
                        <span
                          className="font-mono text-xs font-bold"
                          style={{ color: S.ink }}
                        >
                          00:0{voiceSeconds} / {currentEntVoice.duration}
                        </span>
                        <span
                          className="rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                          style={{
                            background: S.accentSoft,
                            color: S.accent,
                          }}
                        >
                          {isPlayingVoice ? "OPUS 24kHz" : "PAUSED"}
                        </span>
                      </div>
                    </div>

                    {/* Industrial Noise Filter Diagnostics */}
                    <div className="mt-3 grid grid-cols-2 gap-2 text-center font-mono text-[10px]">
                      <div className="rounded-lg bg-white p-2 border border-[#E8DCC8]">
                        <span className="block text-[#78716C]">NOISE ISOLATION</span>
                        <span className="font-bold text-[#15803D]">{currentEntVoice.noiseFilter}</span>
                      </div>
                      <div className="rounded-lg bg-white p-2 border border-[#E8DCC8]">
                        <span className="block text-[#78716C]">ENTERPRISE CONNECTOR</span>
                        <span className="font-bold text-[#B45309]">SAP PM / MM Real-Time</span>
                      </div>
                    </div>
                  </div>

                  {/* Synthesized Response & Action Hook Card */}
                  <div
                    className="rounded-2xl border p-5"
                    style={{
                      borderColor: S.responseBorder,
                      background: S.responseBg,
                    }}
                  >
                    <div
                      className="flex items-center justify-between border-b pb-3"
                      style={{ borderColor: S.borderLight }}
                    >
                      <div className="flex items-center gap-2">
                        <Volume2 className="h-4 w-4" style={{ color: S.accent }} />
                        <span className="text-xs font-bold" style={{ color: S.badge }}>
                          Synthesized Voice Response &amp; ERP Action
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeakEntText(
                            currentEntVoice.responseByLang[language] || currentEntVoice.responseByLang.English
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold text-white shadow-sm"
                        style={{ background: S.accent }}
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{isSpeakingEnt ? "Speaking..." : "Play Spoken Voice"}</span>
                      </button>
                    </div>

                    <p
                      className="mt-3 text-sm font-semibold leading-relaxed"
                      style={{ color: S.ink }}
                    >
                      {currentEntVoice.responseByLang[language] || currentEntVoice.responseByLang.English}
                    </p>

                    <div
                      className="mt-4 flex items-center justify-between border-t pt-3 text-[11px] font-mono"
                      style={{ borderColor: S.borderLight, color: S.body }}
                    >
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5" style={{ color: S.success }} />
                        <span>{currentEntVoice.erpAction}</span>
                      </div>
                      <span className="font-bold text-emerald-700">AUTO-LOGGED</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: ERP & SAP COPILOT
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "erp" && (
                <div className="mt-6 space-y-5">
                  <div>
                    <span
                      className="block text-xs font-semibold"
                      style={{ color: S.body }}
                    >
                      Load sample enterprise query:
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ENT_PRESET_QUERIES.map((p, idx) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setSelectedPreset(idx)}
                          className="rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors"
                          style={
                            selectedPreset === idx
                              ? {
                                  borderColor: S.accent,
                                  background: S.accentSoft,
                                  color: S.accent,
                                }
                              : {
                                  borderColor: S.borderWarm,
                                  background: S.cardBg,
                                  color: S.ink,
                                }
                          }
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleRunQuery} className="flex gap-2">
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      aria-label="Ask an enterprise or ERP question"
                      className="w-full rounded-xl border px-4 py-2.5 text-sm font-medium focus:outline-none"
                      style={{
                        borderColor: S.borderWarm,
                        background: S.inputBg,
                        color: S.ink,
                      }}
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-colors"
                      style={{ background: S.accent }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = S.accentHover)
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = S.accent)
                      }
                    >
                      <Send className="h-4 w-4" />
                      <span>Run</span>
                    </button>
                  </form>

                  {/* Verified Response Card */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedPreset}-${language}-${customReply ? "custom" : "preset"}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-xl border p-5"
                      style={{
                        borderColor: S.responseBorder,
                        background: S.responseBg,
                      }}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span
                          className="inline-flex items-center gap-1.5"
                          style={{ color: S.badge }}
                        >
                          <CheckCircle2
                            className="h-4 w-4"
                            style={{ color: S.accent }}
                          />
                          <span>Verified Response ({language})</span>
                        </span>
                        <span style={{ color: S.badge }}>ERP-Auth Active</span>
                      </div>
                      <p
                        className="mt-2.5 text-sm leading-relaxed sm:text-base"
                        style={{ color: S.ink }}
                      >
                        {currentResponseText}
                      </p>
                      <p
                        className="mt-3 border-t pt-2.5 text-xs font-medium"
                        style={{
                          borderColor: S.borderLight,
                          color: S.body,
                        }}
                      >
                        {currentSourceText}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: SAFETY & PPE VISION
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "safety" && (
                <div className="mt-6 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {FACILITY_ZONES.map((z, idx) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setSelectedZone(idx)}
                        className="rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors"
                        style={
                          selectedZone === idx
                            ? {
                                borderColor: S.accent,
                                background: S.accent,
                                color: "#FFFFFF",
                              }
                            : {
                                borderColor: S.borderWarm,
                                background: S.cardBg,
                                color: S.ink,
                              }
                        }
                      >
                        {z.name}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedZone}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-xl border p-5"
                      style={{
                        borderColor: S.borderWarm,
                        background: S.cardBg,
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h4
                            className="text-base font-bold"
                            style={{ color: S.ink }}
                          >
                            {activeZoneObj.name}
                          </h4>
                          <span
                            className="font-mono text-xs font-semibold"
                            style={{ color: S.accent }}
                          >
                            {activeZoneObj.workers} workers on-floor &bull; {activeZoneObj.status}
                          </span>
                        </div>
                        <div className="text-right">
                          <div
                            className="text-2xl font-black"
                            style={{ color: S.accent }}
                          >
                            {activeZoneObj.metric}
                          </div>
                          <span
                            className="font-mono text-[10px] font-bold uppercase tracking-wider"
                            style={{ color: S.muted }}
                          >
                            {activeZoneObj.metricLabel}
                          </span>
                        </div>
                      </div>

                      <div className="mt-5 grid grid-cols-3 gap-3">
                        <div className="rounded-xl border border-white bg-white p-3.5 text-center">
                          <TrendingUp
                            className="mx-auto h-5 w-5"
                            style={{ color: S.success }}
                          />
                          <p
                            className="mt-1 text-lg font-bold"
                            style={{ color: S.ink }}
                          >
                            {activeZoneObj.metric}
                          </p>
                          <span className="text-[10px]" style={{ color: S.muted }}>
                            {activeZoneObj.metricLabel}
                          </span>
                        </div>
                        <div className="rounded-xl border border-white bg-white p-3.5 text-center">
                          <Package
                            className="mx-auto h-5 w-5"
                            style={{ color: S.accent }}
                          />
                          <p
                            className="mt-1 text-lg font-bold"
                            style={{ color: S.ink }}
                          >
                            {activeZoneObj.workers}
                          </p>
                          <span className="text-[10px]" style={{ color: S.muted }}>
                            Personnel
                          </span>
                        </div>
                        <div className="rounded-xl border border-white bg-white p-3.5 text-center">
                          <ShieldCheck
                            className="mx-auto h-5 w-5"
                            style={{ color: S.success }}
                          />
                          <p
                            className="mt-1 text-xs font-bold"
                            style={{ color: S.ink }}
                          >
                            {activeZoneObj.highlight}
                          </p>
                          <span className="text-[10px]" style={{ color: S.muted }}>
                            Last Event
                          </span>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold">
                          <span style={{ color: S.muted }}>
                            EDGE INFERENCE PIPELINE
                          </span>
                          <span style={{ color: S.success }}>
                            YOLOv11 &bull; SUB-20ms
                          </span>
                        </div>
                        <div
                          className="mt-1.5 h-2 w-full overflow-hidden rounded-full"
                          style={{ background: S.borderWarm }}
                        >
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: S.accent }}
                            initial={{ width: 0 }}
                            animate={{ width: "98.7%" }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: ASSET INTELLIGENCE & AUTONOMOUS WORKFLOW
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "facility" && (
                <div className="mt-6 space-y-4">
                  <div
                    className="flex items-center justify-between rounded-xl border p-4"
                    style={{
                      borderColor: S.borderWarm,
                      background: S.cardBg,
                    }}
                  >
                    <div>
                      <h4
                        className="text-sm font-bold"
                        style={{ color: S.ink }}
                      >
                        Automated ERP Workflow &amp; Delegated Authority
                      </h4>
                      <p
                        className="mt-0.5 text-xs"
                        style={{ color: S.body }}
                      >
                        Toggle automated invoice tolerance and PO approval rules
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAutoApproval((prev) => !prev)}
                      className="rounded-xl px-4 py-2 text-xs font-semibold transition-colors"
                      style={
                        autoApproval
                          ? { background: S.accent, color: "#FFFFFF" }
                          : {
                              border: `1px solid ${S.borderWarm}`,
                              background: "#FFFFFF",
                              color: S.ink,
                            }
                      }
                    >
                      {autoApproval ? "Auto-Approve Active" : "Manual Review"}
                    </button>
                  </div>

                  <div
                    className="rounded-xl border p-5"
                    style={{
                      borderColor: S.responseBorder,
                      background: S.responseBg,
                    }}
                  >
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <Wrench className="h-4 w-4" style={{ color: S.accent }} />
                      <span style={{ color: S.badge }}>
                        Asset &amp; Facility Intelligence Console
                      </span>
                    </div>
                    <p
                      className="mt-2.5 text-sm leading-relaxed"
                      style={{ color: S.ink }}
                    >
                      {autoApproval
                        ? "Invoice mismatch within 0.5% tolerance auto-approved under CFO Delegated Authority threshold Rule 4. Dock 3 turnaround at 24 mins (target <30). Forklift path optimization: 92/100. Zero pending escalations."
                        : "Manual dual-approval mode active. All invoices exceeding ₹2L require CFO countersign. Dock efficiency metrics routed to shift supervisor for sign-off. Exception queue: 3 items pending."}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div
                      className="rounded-xl border bg-white p-4"
                      style={{ borderColor: S.borderWarm }}
                    >
                      <div className="flex items-center gap-2">
                        <BarChart3
                          className="h-4 w-4"
                          style={{ color: S.accent }}
                        />
                        <span
                          className="text-xs font-semibold"
                          style={{ color: S.muted }}
                        >
                          Dock Efficiency
                        </span>
                      </div>
                      <p
                        className="mt-1.5 text-2xl font-bold"
                        style={{ color: S.ink }}
                      >
                        92<span className="text-sm font-medium">/100</span>
                      </p>
                    </div>
                    <div
                      className="rounded-xl border bg-white p-4"
                      style={{ borderColor: S.borderWarm }}
                    >
                      <div className="flex items-center gap-2">
                        <AlertTriangle
                          className="h-4 w-4"
                          style={{ color: S.accentMid }}
                        />
                        <span
                          className="text-xs font-semibold"
                          style={{ color: S.muted }}
                        >
                          Open Exceptions
                        </span>
                      </div>
                      <p
                        className="mt-1.5 text-2xl font-bold"
                        style={{ color: S.ink }}
                      >
                        {autoApproval ? "0" : "3"}
                        <span
                          className="ml-1.5 text-xs font-semibold"
                          style={{ color: autoApproval ? S.success : S.accentMid }}
                        >
                          {autoApproval ? "All Clear" : "Pending"}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Narrative Column */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: S.ink }}
            >
              AI for Enterprise Operations
            </h2>

            <p
              className="mt-4 text-base leading-relaxed"
              style={{ color: S.body }}
            >
              Oasys helps enterprises apply AI to knowledge access, workforce
              operations, safety, compliance and data interaction. Our solutions
              connect with existing ERP platforms, databases, portals and
              operational workflows rather than creating another isolated
              technology layer.
            </p>

            {/* Mode Switcher Buttons */}
            <div className="mt-8">
              <h3
                className="text-sm font-semibold"
                style={{ color: S.ink }}
              >
                Test enterprise workflows interactively
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {ENT_MODES.map((m) => {
                  const Icon = m.icon;
                  const active = activeMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMode(m.id)}
                      className="flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-all sm:text-sm"
                      style={
                        active
                          ? {
                              borderColor: S.accent,
                              background: S.accent,
                              color: "#FFFFFF",
                              boxShadow: "0 2px 8px rgba(180,83,9,0.15)",
                            }
                          : {
                              borderColor: S.borderWarm,
                              background: "#FFFFFF",
                              color: S.ink,
                            }
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="leading-tight">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Capability Matrix */}
            <div
              className="mt-8 rounded-2xl border bg-white p-5"
              style={{ borderColor: S.borderWarm }}
            >
              <h3
                className="text-sm font-semibold"
                style={{ color: S.ink }}
              >
                Enterprise applications
              </h3>
              <ul className="mt-3.5 space-y-2 text-xs font-medium sm:text-sm">
                {ENT_CAPABILITIES.map((cap, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2.5"
                    style={{ color: S.body }}
                  >
                    <span className="oasys-bullet" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
