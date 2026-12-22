import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "motion/react";
import {
  Send,
  Mic,
  Video,
  ScanFace,
  FileText,
  CheckCircle2,
  Play,
  Square,
  ShieldCheck,
  Volume2,
  VolumeX,
  Radio,
  Headphones,
  Languages,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Activity,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/* ─── RAG Policy Presets ─── */
const PRESET_QUERIES = [
  {
    label: "MSME Subsidy Circular",
    query: "How do I apply for the state MSME subsidy scheme?",
    replyByLang: {
      English:
        "Verified Circular #402-B: Eligible enterprises can submit Udyam registration and a DPR via the State Single Window Portal within 30 days.",
      Hindi:
        "सत्यापित परिपत्र #402-B: पात्र उद्यम 30 दिनों के भीतर स्टेट सिंगल विंडो पोर्टल के माध्यम से उद्यम पंजीकरण और डीपीआर जमा कर सकते हैं।",
      Odia:
        "ଯାଞ୍ଚ ହୋଇଥିବା ପରିପତ୍ର #402-B: ଯୋଗ୍ୟ ଉଦ୍ୟୋଗଗୁଡ଼ିକ 30 ଦିନ ମଧ୍ୟରେ ଷ୍ଟେଟ୍ ସିଙ୍ଗଲ୍ ୱିଣ୍ଡୋ ପୋର୍ଟାଲ୍ ମାଧ୍ୟମରେ ଉଦ୍ୟମ ପଞ୍ଜୀକରଣ ଏବଂ DPR ଦାଖଲ କରିପାରିବେ।",
    },
    source: "State Industries & MSME Circular #402-B • Role-Verified",
  },
  {
    label: "Transport & Route Info",
    query: "Check intercity bus schedule and live crowd status for Route 24B",
    replyByLang: {
      English:
        "Route 24B operational status: 14 buses active, next departure in 6 minutes from Bay 03, passenger boarding load at 68%.",
      Hindi:
        "रूट 24B परिचालन स्थिति: 14 बसें सक्रिय, बे 03 से अगला प्रस्थान 6 मिनट में, यात्री बोर्डिंग 68% पर।",
      Odia:
        "ରୁଟ୍ 24B କାର୍ଯ୍ୟକ୍ଷମ ସ୍ଥିତି: 14ଟି ବସ୍ ସକ୍ରିୟ, ବେ 03 ରୁ ପରବର୍ତ୍ତୀ ପ୍ରସ୍ଥାନ 6 ମିନିଟରେ, ଯାତ୍ରୀ ବୋର୍ଡିଂ 68% ରେ।",
    },
    source: "Public Transport Operations Feed • Real-Time Sync",
  },
  {
    label: "Facility & Identity Access",
    query: "Verify institutional gate attendance and facility safety compliance",
    replyByLang: {
      English:
        "Gate & Campus Telemetry: Morning shift verification at 99.1% match rate; perimeter CCTV zones A–D operating with automated incident alerts active.",
      Hindi:
        "गेट और कैंपस टेलीमेट्री: सुबह की शिफ्ट का सत्यापन 99.1% मिलान दर पर; परिधि CCTV ज़ोन A–D स्वचालित अलर्ट के साथ सक्रिय।",
      Odia:
        "ଗେଟ୍ ଏବଂ କ୍ୟାମ୍ପସ୍ ଟେଲିମେଟ୍ରି: ସକାଳ ସିଫ୍ଟ ଯାଞ୍ଚ 99.1% ମ୍ୟାଚ୍ ହାରରେ; ପରିଧି CCTV ଜୋନ୍ A–D ସ୍ୱୟଂଚାଳିତ ଆଲର୍ଟ ସହିତ ସକ୍ରିୟ।",
    },
    source: "Institutional VMS & Identity Audit Log • Governed Access",
  },
];

/* ─── Dedicated Voice AI Sample Data ─── */
const VOICE_SAMPLE_DATA = [
  {
    id: "pension",
    title: "Social Welfare & KALIA Pension Inquiry",
    category: "Direct Benefit Transfer (DBT)",
    duration: "00:04",
    dialects: "Odia (Coastal) • Hindi • English",
    confidence: "99.4%",
    snr: "-46 dB",
    latency: "128 ms",
    audioCodec: "Opus 16kHz @ 24kbps",
    promptByLang: {
      Odia: "ମୋ ବାର୍ଦ୍ଧକ୍ୟ ଭତ୍ତା ଏବଂ କାଳିଆ ଯୋଜନାର ୧୧ଶ କିସ୍ତି ଟଙ୍କା ଖାତାକୁ ଆସିଛି କି ନାହିଁ ଦେଖନ୍ତୁ?",
      Hindi: "मेरी वृद्धावस्था पेंशन और कालिया योजना की 11वीं किस्त खाते में आई है या नहीं जांचें?",
      English: "Check whether my Old Age Pension and KALIA Scheme 11th installment have been credited to my bank account?",
    },
    responseByLang: {
      Odia: "ଯାଞ୍ଚ ସଫଳ: ଆପଣଙ୍କ ଆଧାର ସଂଲଗ୍ନ ୟୁକୋ ବ୍ୟାଙ୍କ ଖାତାରେ ₹୨,୦୦୦ କାଳିଆ କିସ୍ତି ୧୪ ତାରିଖରେ ଜମା ହୋଇସାରିଛି। ବାର୍ଦ୍ଧକ୍ୟ ଭତ୍ତା ବ୍ୟାଚ୍ #104 କ୍ଲିୟର ହୋଇଛି।",
      Hindi: "सत्यापन सफल: आपके आधार से जुड़े यूको बैंक खाते में ₹2,000 की कालिया किस्त 14 तारीख को जमा कर दी गई है। वृद्धावस्था पेंशन बैच #104 स्वीकृत हो चुका है।",
      English: "Verification confirmed: The ₹2,000 KALIA installment was credited to your Aadhaar-linked UCO Bank account on the 14th. Old Age Pension batch #104 has cleared.",
    },
    source: "State DBT Portal & Treasury Integration • Verified Aadhaar Hash",
  },
  {
    id: "transit",
    title: "Public Transit & Mo Bus Live Headway",
    category: "Urban Mobility Intelligence",
    duration: "00:03",
    dialects: "Bilingual Code-Switching (Odia-English)",
    confidence: "98.9%",
    snr: "-42 dB",
    latency: "115 ms",
    audioCodec: "Opus 16kHz @ 24kbps",
    promptByLang: {
      Odia: "ମାଷ୍ଟର କ୍ୟାଣ୍ଟିନରୁ କଟକ ଯିବା ପାଇଁ ପରବର୍ତ୍ତୀ ରୁଟ୍ ୨୪-ବି ବସ୍ କେତେବେଳେ ଆସିବ?",
      Hindi: "मास्टर कैंटीन से कटक जाने वाली अगली रूट 24-B बस कितने समय में पहुंचेगी?",
      English: "When will the next Route 24-B bus arrive at Master Canteen for transit to Cuttack?",
    },
    responseByLang: {
      Odia: "ରୁଟ୍ ୨୪-ବି ବସ୍ ବର୍ତ୍ତମାନ ରାଜମହଲ ଛକ ଅତିକ୍ରମ କରୁଛି। ମାଷ୍ଟର କ୍ୟାଣ୍ଟିନ୍ ଷ୍ଟପରେ ୪ ମିନିଟରେ ପହଞ୍ଚିବ। ବର୍ତ୍ତମାନ ଯାତ୍ରୀ ଭିଡ଼ ୬୨% ରହିଛି।",
      Hindi: "रूट 24-B बस अभी राजमहल चौराहे को पार कर रही है। मास्टर कैंटीन स्टॉप पर 4 मिनट में पहुंचेगी। वर्तमान यात्री भार 62% है।",
      English: "Route 24-B is currently crossing Rajmahal Square. It will arrive at Master Canteen Bay in 4 minutes. Current passenger occupancy is 62%.",
    },
    source: "CRUT Mo Bus Automated Vehicle Location (AVL) GPS Stream",
  },
  {
    id: "health",
    title: "District Hospital OPD Token Booking",
    category: "Public Healthcare Assistance",
    duration: "00:05",
    dialects: "Hindi • Odia • English",
    confidence: "99.1%",
    snr: "-48 dB",
    latency: "135 ms",
    audioCodec: "Opus 16kHz @ 24kbps",
    promptByLang: {
      Odia: "କଟକ ଏସସିବି ମେଡିକାଲରେ ହୃଦରୋଗ ଓପିଡି ଟୋକନ କିପରି ଏବଂ କେତେବେଳେ ବୁକିଂ କରିବି?",
      Hindi: "कटक एससीबी मेडिकल कॉलेज में कार्डियोलॉजी ओपीडी टोकन कैसे और किस समय बुक करें?",
      English: "How and at what time can I book a Cardiology OPD appointment token at SCB Medical College?",
    },
    responseByLang: {
      Odia: "କାର୍ଡିଓଲୋଜି ଓପିଡି ଟୋକନ୍ ପ୍ରତ୍ୟେକ କାର୍ଯ୍ୟଦିବସ ସକାଳ ୮ଟାରୁ ଇ-ଅସ୍ପତାଲ ପୋର୍ଟାଲ୍ କିମ୍ବା ୧୦୪ ହେଲ୍ପଲାଇନ୍ ମାଧ୍ୟମରେ ଉପଲବ୍ଧ। ଆଜିର ୬୦ଟି ଟୋକନ୍ ବଳକା ଅଛି।",
      Hindi: "कार्डियोलॉजी ओपीडी टोकन प्रत्येक कार्यदिवस सुबह 8 बजे से ई-हॉस्पिटल पोर्टल या 104 हेल्पलाइन द्वारा उपलब्ध है। आज 60 टोकन उपलब्ध हैं।",
      English: "Cardiology OPD tokens open daily at 8:00 AM via the e-Hospital citizen portal or the 104 voice helpline. 60 tokens currently remain available today.",
    },
    source: "State Health Dept. e-Hospital Token API • Departmental Registry",
  },
  {
    id: "land",
    title: "Land Records & Bhulekh RoR Mutation",
    category: "Revenue & Land Administration",
    duration: "00:04",
    dialects: "Odia • English",
    confidence: "99.5%",
    snr: "-44 dB",
    latency: "142 ms",
    audioCodec: "Opus 16kHz @ 24kbps",
    promptByLang: {
      Odia: "ଜମି ଖତିୟାନ ନକଲ (RoR) ଭୂଲେଖ ପୋର୍ଟାଲରୁ ଡାଉନଲୋଡ୍ କରିବା ପାଇଁ କେଉଁ ସୂଚନା ଆବଶ୍ୟକ?",
      Hindi: "भूलेख पोर्टल से जमीन की खतियान प्रति (RoR) डाउनलोड करने के लिए क्या जानकारी चाहिए?",
      English: "What details are required to download a certified RoR land record from the Bhulekh portal?",
    },
    responseByLang: {
      Odia: "ଆପଣଙ୍କ ଜିଲ୍ଲା, ତହସିଲ, ମୌଜା ଏବଂ ଖତିୟାନ ନମ୍ବର ଦେଇ ଭୂଲେଖ ଓଡ଼ିଶା ପୋର୍ଟାଲରୁ ମାଗଣାରେ ଡିଜିଟାଲ୍ ସ୍ୱାକ୍ଷରିତ RoR ଡାଉନଲୋଡ୍ କରିପାରିବେ।",
      Hindi: "अपने जिले, तहसील, मौजा और खतियान संख्या का चयन करके भूलेख ओडिशा पोर्टल से डिजिटल रूप से हस्ताक्षरित RoR निःशुल्क डाउनलोड कर सकते हैं।",
      English: "Select your District, Tahasil, Village (Mouza), and Khatian Number on the Bhulekh Odisha portal to instantly download the digitally verified RoR.",
    },
    source: "Revenue & Disaster Management Dept. • Bhulekh Odisha Repository",
  },
];

const MODES = [
  { id: "rag", label: "Policy & Helpdesk AI", icon: FileText },
  { id: "voice", label: "Voice AI (11+ Languages)", icon: Mic },
  { id: "vision", label: "CCTV & Crowd Vision", icon: Video },
  { id: "identity", label: "Identity & Control Room", icon: ScanFace },
];

const CAMERA_ZONES = [
  { id: "zone-a", name: "Citizen Kendra Hall", footfall: 138, status: "Normal Flow", alert: "Queue wait < 4 mins" },
  { id: "zone-b", name: "Transit Terminal Concourse", footfall: 284, status: "Peak Crowd", alert: "Extra desk routed" },
  { id: "zone-c", name: "Restricted Infrastructure Gate", footfall: 19, status: "Monitored", alert: "Zero unauthorized dwell" },
];

const GOV_CAPABILITIES = [
  "Citizen-information and departmental helpdesk assistants",
  "Policy, circular, scheme and document knowledge systems",
  "Multilingual text and voice access for public services",
  "Transport information and operational-assistance platforms",
  "CCTV-enabled monitoring for facilities and public infrastructure",
  "Attendance, identity verification and controlled-access systems",
  "Crowd, footfall and visitor-flow analytics",
  "Safety, compliance and defined incident-event detection",
  "AI-enabled dashboards for administrators and control rooms",
];

export default function InteractiveGovShowcase() {
  const sectionRef = useRef(null);
  const [activeMode, setActiveMode] = useState("voice"); // Default to voice so user sees sample data immediately!
  const [language, setLanguage] = useState("Odia");     // Default to Odia to showcase regional depth
  const [selectedPreset, setSelectedPreset] = useState(0);
  const [customInput, setCustomInput] = useState(PRESET_QUERIES[0].query);
  const [customReply, setCustomReply] = useState(null);
  
  // Voice AI States
  const [selectedVoiceSample, setSelectedVoiceSample] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(true);
  const [playbackSeconds, setPlaybackSeconds] = useState(2);
  const [isSpeakingResponse, setIsSpeakingResponse] = useState(false);

  const [selectedZone, setSelectedZone] = useState(0);
  const [verifiedCheck, setVerifiedCheck] = useState(true);

  // Sync text input with preset in RAG mode
  useEffect(() => {
    const preset = PRESET_QUERIES[selectedPreset];
    setCustomInput(preset.query);
    setCustomReply(null);
  }, [selectedPreset]);

  // Simulated audio playback ticker
  useEffect(() => {
    let interval = null;
    if (isPlayingAudio || isSpeakingResponse) {
      interval = setInterval(() => {
        setPlaybackSeconds((prev) => (prev >= 5 ? 1 : prev + 1));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlayingAudio, isSpeakingResponse]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".gov-interactive-console",
          { y: 22 },
          {
            y: -22,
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

    const matchedPreset = PRESET_QUERIES.find(
      (p) => p.query.toLowerCase() === trimmed.toLowerCase()
    );

    if (matchedPreset) {
      setCustomReply({
        text: matchedPreset.replyByLang[language] || matchedPreset.replyByLang.English,
        source: matchedPreset.source,
      });
    } else {
      setCustomReply({
        text: `[${language}] Processed query "${trimmed}" against approved public-sector knowledge sources with role-based access and source citation enabled.`,
        source: "Departmental RAG & Governance Pipeline • Live Simulation",
      });
    }
  };

  const handleSpeakText = (text) => {
    setIsSpeakingResponse(true);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      utterance.onend = () => setIsSpeakingResponse(false);
      utterance.onerror = () => setIsSpeakingResponse(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsSpeakingResponse(false), 4000);
    }
  };

  const activePreset = PRESET_QUERIES[selectedPreset];
  const currentResponseText = customReply
    ? customReply.text
    : (activePreset.replyByLang[language] || activePreset.replyByLang.English);
  const currentSourceText = customReply
    ? customReply.source
    : activePreset.source;

  const currentVoice = VOICE_SAMPLE_DATA[selectedVoiceSample];
  const activeZoneObj = CAMERA_ZONES[selectedZone];

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#E2E8F0] bg-[#F6F8FB] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: Narrative + Mode Switcher */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight text-[#1E293B] sm:text-4xl">
              AI for Government, PSUs and Public Institutions
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Government AI must work within real operational conditions: diverse users, multilingual access, existing departmental systems, sensitive information, distributed infrastructure and defined governance responsibilities. Oasys combines AI capability with experience across e-governance, institutional platforms and public-sector technology programs.
            </p>

            {/* Interactive Mode Selector */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-[#1E293B]">
                Test operational workflows interactively
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {MODES.map((m) => {
                  const Icon = m.icon;
                  const active = activeMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveMode(m.id)}
                      className={`flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-left text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                          : "border-[#E2E8F0] bg-white text-[#334155] hover:border-[#93C5FD]"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="leading-tight">{m.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Capability Matrix */}
            <div className="mt-8 rounded-2xl border border-[#E2E8F0] bg-white p-5">
              <h3 className="text-sm font-semibold text-[#1E293B]">
                Government and public-sector applications
              </h3>
              <ul className="mt-3.5 space-y-2 text-xs font-medium text-[#475569] sm:text-sm">
                {GOV_CAPABILITIES.map((cap, idx) => (
                  <li key={idx} className="flex items-center gap-2.5">
                    <span className="oasys-bullet" aria-hidden="true" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Sandbox Console */}
          <div className="gov-interactive-console lg:col-span-7">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_14px_34px_-14px_rgba(30,58,138,0.10)] sm:p-8">
              {/* Header Controls: Mode Indicator & Language Selector */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB] animate-pulse" />
                  <span className="text-sm font-bold text-[#1E293B]">
                    {activeMode === "voice"
                      ? "Vernacular Voice AI Sandbox (Speech-to-Text & TTS)"
                      : activeMode === "rag"
                      ? "Policy & Departmental Helpdesk AI"
                      : activeMode === "vision"
                      ? "CCTV & Urban Crowd Vision Console"
                      : "Identity, Access & Control Room"}
                  </span>
                </div>

                {/* Multilingual Language Switcher */}
                <div className="inline-flex rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
                  {["Odia", "Hindi", "English"].map((lang) => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setLanguage(lang)}
                      className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        language === lang
                          ? "bg-[#2563EB] text-white"
                          : "text-[#475569] hover:text-[#1E293B]"
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              {/* ─────────────────────────────────────────────────────────────
                  MODE: VOICE AI (11+ LANGUAGES) — DEDICATED AUDIO SAMPLE STUDIO
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "voice" && (
                <div className="mt-6 space-y-6">
                  {/* Sample Voice Scenario Selector */}
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#475569]">
                        Select Real-World Spoken Sample Scenario:
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#2563EB]">
                        11+ Indian Languages &bull; Local GPU
                      </span>
                    </div>

                    <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {VOICE_SAMPLE_DATA.map((item, idx) => {
                        const isSelected = selectedVoiceSample === idx;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setSelectedVoiceSample(idx);
                              setIsPlayingAudio(true);
                              setPlaybackSeconds(1);
                            }}
                            className={`rounded-xl border p-3 text-left transition-all ${
                              isSelected
                                ? "border-[#2563EB] bg-[#EFF6FF] text-[#1E3A8A] ring-2 ring-[#2563EB]/20"
                                : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#2563EB]">
                                SAMPLE 0{idx + 1}
                              </span>
                              <span className="font-mono text-[10px] text-slate-500">
                                {item.duration}
                              </span>
                            </div>
                            <h4 className="mt-1 text-xs font-bold text-[#1E293B]">
                              {item.title}
                            </h4>
                            <span className="mt-0.5 block text-[10px] text-[#64748B]">
                              {item.category}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Active Voice Intake Simulation Card */}
                  <div className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                      <div className="flex items-center gap-2">
                        <Radio className="h-4 w-4 text-[#2563EB] animate-pulse" />
                        <span className="font-mono text-xs font-bold uppercase text-[#1E293B]">
                          Live Speech Intake ({language})
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 border border-emerald-200">
                        CONFIDENCE: {currentVoice.confidence}
                      </span>
                    </div>

                    {/* Spoken Query Display */}
                    <div className="mt-4">
                      <span className="text-[10px] font-mono font-bold uppercase text-[#64748B]">
                        Transcribed Spoken Audio Prompt:
                      </span>
                      <p className="mt-1 text-sm font-bold text-[#0F172A] leading-relaxed">
                        &ldquo;{currentVoice.promptByLang[language] || currentVoice.promptByLang.English}&rdquo;
                      </p>
                      {language !== "English" && (
                        <p className="mt-1 text-xs text-[#64748B] italic">
                          Eng Translation: &ldquo;{currentVoice.promptByLang.English}&rdquo;
                        </p>
                      )}
                    </div>

                    {/* Interactive Animated Waveform & Playback Controls */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CBD5E1] bg-white p-3.5">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlayingAudio((prev) => !prev)}
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]"
                          aria-label={isPlayingAudio ? "Pause speech simulation" : "Play speech simulation"}
                        >
                          {isPlayingAudio ? (
                            <Square className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-4 w-4 fill-current ml-0.5" />
                          )}
                        </button>

                        {/* High-Density 24-Bar Sound Equalizer Waveform */}
                        <div className="flex h-8 items-center gap-1">
                          {[0.3, 0.7, 0.4, 0.9, 0.6, 1, 0.45, 0.8, 0.95, 0.5, 0.85, 0.4, 0.75, 0.9, 0.65, 0.85, 0.4, 0.95, 0.55, 0.7, 0.35, 0.8, 0.5, 0.65].map(
                            (peak, i) => (
                              <motion.span
                                key={i}
                                animate={
                                  isPlayingAudio
                                    ? { scaleY: [0.2, peak, 0.25] }
                                    : { scaleY: 0.2 }
                                }
                                transition={{
                                  duration: 0.75,
                                  repeat: Infinity,
                                  delay: i * 0.04,
                                  ease: "easeInOut",
                                }}
                                className="h-7 w-1 origin-center rounded-full bg-[#2563EB]"
                              />
                            )
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-right">
                        <span className="font-mono text-xs font-bold text-[#1E293B]">
                          00:0{playbackSeconds} / {currentVoice.duration}
                        </span>
                        <span className="rounded bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#2563EB]">
                          {isPlayingAudio ? "STREAMING PCM" : "PAUSED"}
                        </span>
                      </div>
                    </div>

                    {/* Acoustic Telemetry Diagnostics */}
                    <div className="mt-3 grid grid-cols-3 gap-2 text-center font-mono text-[10px]">
                      <div className="rounded-lg bg-white p-2 border border-slate-200">
                        <span className="block text-[#64748B]">LATENCY</span>
                        <span className="font-bold text-emerald-600">{currentVoice.latency}</span>
                      </div>
                      <div className="rounded-lg bg-white p-2 border border-slate-200">
                        <span className="block text-[#64748B]">NOISE FLOOR</span>
                        <span className="font-bold text-[#1E293B]">{currentVoice.snr}</span>
                      </div>
                      <div className="rounded-lg bg-white p-2 border border-slate-200">
                        <span className="block text-[#64748B]">CODEC</span>
                        <span className="font-bold text-[#2563EB]">{currentVoice.audioCodec}</span>
                      </div>
                    </div>
                  </div>

                  {/* Synthesized Spoken Output (TTS) */}
                  <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                    <div className="flex items-center justify-between border-b border-[#DBEAFE] pb-3">
                      <div className="flex items-center gap-2">
                        <Volume2 className="h-4 w-4 text-[#2563EB]" />
                        <span className="text-xs font-bold text-[#1E3A8A]">
                          Synthesized Voice Response (Text-to-Speech)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleSpeakText(
                            currentVoice.responseByLang[language] || currentVoice.responseByLang.English
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1 text-xs font-bold text-white shadow-sm hover:bg-[#1D4ED8]"
                      >
                        <Play className="h-3 w-3 fill-current" />
                        <span>{isSpeakingResponse ? "Speaking..." : "Play Spoken Audio"}</span>
                      </button>
                    </div>

                    <p className="mt-3 text-sm font-semibold leading-relaxed text-[#1E293B]">
                      {currentVoice.responseByLang[language] || currentVoice.responseByLang.English}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#DBEAFE] pt-3 text-[11px] font-mono text-[#475569]">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>{currentVoice.source}</span>
                      </div>
                      <span className="text-emerald-700 font-bold">100% CITED</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: RAG POLICY & HELPDESK AI
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "rag" && (
                <div className="mt-6 space-y-5">
                  <div>
                    <span className="block text-xs font-semibold text-[#475569]">
                      Load sample operational circular query:
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PRESET_QUERIES.map((p, idx) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => setSelectedPreset(idx)}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                            selectedPreset === idx
                              ? "border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]"
                              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]"
                          }`}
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
                      aria-label="Ask a citizen or departmental question"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <Send className="h-4 w-4" />
                      <span>Run</span>
                    </button>
                  </form>

                  {/* Verified RAG Response */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${selectedPreset}-${language}-${customReply ? "custom" : "preset"}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5"
                    >
                      <div className="flex items-center justify-between text-xs font-semibold text-[#1E3A8A]">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-[#2563EB]" />
                          <span>Verified Response ({language})</span>
                        </span>
                        <span>Role-Auth Active</span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1E293B] sm:text-base">
                        {currentResponseText}
                      </p>
                      <p className="mt-3 border-t border-[#DBEAFE] pt-2.5 text-xs font-medium text-[#475569]">
                        {currentSourceText}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: CCTV & CROWD VISION
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "vision" && (
                <div className="mt-6 space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {CAMERA_ZONES.map((z, idx) => (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setSelectedZone(idx)}
                        className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          selectedZone === idx
                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
                        }`}
                      >
                        {z.name}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:grid-cols-3">
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <span className="text-xs text-[#475569]">Tracked Footfall</span>
                      <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                        {activeZoneObj.footfall}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <span className="text-xs text-[#475569]">Flow State</span>
                      <p className="mt-1 text-lg font-bold text-[#2563EB]">
                        {activeZoneObj.status}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                      <span className="text-xs text-[#475569]">Operational Action</span>
                      <p className="mt-1 text-sm font-bold text-[#1E293B]">
                        {activeZoneObj.alert}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ─────────────────────────────────────────────────────────────
                  MODE: IDENTITY & GOVERNANCE
                 ───────────────────────────────────────────────────────────── */}
              {activeMode === "identity" && (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                    <div>
                      <h4 className="text-sm font-bold text-[#1E293B]">
                        Human-in-the-Loop Escalation &amp; Audit Logging
                      </h4>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        Toggle governance verification for identity and incident records
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setVerifiedCheck((prev) => !prev)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                        verifiedCheck
                          ? "bg-[#2563EB] text-white"
                          : "border border-[#CBD5E1] bg-white text-[#334155]"
                      }`}
                    >
                      {verifiedCheck ? "Enabled" : "Standard"}
                    </button>
                  </div>

                  <div className="rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] p-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]">
                      <ShieldCheck className="h-4 w-4 text-[#2563EB]" />
                      <span>Control Room &amp; Identity Status</span>
                    </div>
                    <p className="mt-2 text-sm text-[#1E293B]">
                      {verifiedCheck
                        ? "All facial-recognition attendance logs and safety alerts are tied to role-based permissions, confidence thresholds, and immutable audit trails."
                        : "Baseline automated verification active; switch to Enabled to enforce dual-stage supervisor review on edge events."}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
