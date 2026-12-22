/**
 * ChallengeCardVisual Component
 * Custom 3D Isometric Visual Illustrations matching Image 1 (media_1794225888031_5d1577ff.jpg):
 * - Card 01: Paper inbox tray, stack of documents, turned wooden stamp, floating hourglass card, parliament dome
 * - Card 02: Inter-agency database mesh & real-time data exchange pipeline
 * - Card 03: Cryptographic SLA audit ledger & verified shield seal
 * - Card 04: Cloud-native API microservices cluster
 * - Card 05: Omnichannel citizen touchpoints (mobile, assisted kiosk, multilingual voice)
 */
export default function ChallengeCardVisual({ number }) {
  if (number === "01") {
    // ─── Challenge 01: Inefficient Processes (Exact Match to Image 1) ───
    return (
      <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center select-none pointer-events-none">
        <svg
          viewBox="0 0 240 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-h-[190px] drop-shadow-md"
        >
          {/* Subtle Parliament Dome Silhouette in Background (Golden Warm Tone) */}
          <g opacity="0.45" transform="translate(45, 15)">
            <ellipse cx="65" cy="55" rx="55" ry="14" fill="#F1ECE1" />
            <path
              d="M 25 55 C 25 22, 105 22, 105 55 Z"
              fill="#EFE7D8"
              stroke="#DFD5C2"
              strokeWidth="1.2"
            />
            {/* Dome Finial Pillar */}
            <rect x="63" y="10" width="4" height="15" rx="2" fill="#D5C5A8" />
            <circle cx="65" cy="9" r="3.5" fill="#D5C5A8" />
            {/* Dome Arched Windows */}
            <path d="M 38 48 Q 42 38 46 48 Z" fill="#D8CCA8" />
            <path d="M 52 46 Q 56 36 60 46 Z" fill="#D8CCA8" />
            <path d="M 68 46 Q 72 36 76 46 Z" fill="#D8CCA8" />
            <path d="M 82 48 Q 86 38 90 48 Z" fill="#D8CCA8" />
          </g>

          {/* Soft Cream Base Pedestal with Warm Rim Light */}
          <ellipse cx="120" cy="148" rx="85" ry="32" fill="#FAF6EE" stroke="#EFE6D5" strokeWidth="1.5" />
          <ellipse cx="120" cy="144" rx="72" ry="24" fill="#FFFFFF" opacity="0.9" />

          {/* White Paper Inbox Tray */}
          <g transform="translate(62, 75)">
            {/* Tray Bottom & Back */}
            <path
              d="M 5 45 L 85 18 L 105 38 L 25 68 Z"
              fill="#E2E8F0"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            {/* Stack of Paper Documents inside Tray */}
            {/* Sheet 3 (Bottom) */}
            <path
              d="M 12 40 L 82 17 L 98 33 L 28 58 Z"
              fill="#F1F5F9"
              stroke="#CBD5E1"
              strokeWidth="1"
            />
            {/* Sheet 2 (Middle) */}
            <path
              d="M 14 36 L 84 14 L 100 30 L 30 54 Z"
              fill="#F8FAFC"
              stroke="#E2E8F0"
              strokeWidth="1"
            />
            {/* Sheet 1 (Top) */}
            <path
              d="M 16 32 L 86 11 L 102 27 L 32 50 Z"
              fill="#FFFFFF"
              stroke="#E2E8F0"
              strokeWidth="1.2"
            />
            {/* Document Lines & Gold Emblem Header */}
            <ellipse cx="62" cy="22" rx="4" ry="2" fill="#F59E0B" opacity="0.8" />
            <line x1="36" y1="32" x2="88" y2="16" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="38" y1="36" x2="80" y2="23" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="40" y1="40" x2="72" y2="30" stroke="#CBD5E1" strokeWidth="1.2" strokeLinecap="round" />

            {/* Tray Front Walls */}
            <path
              d="M 5 45 L 5 56 L 25 78 L 105 48 L 105 38 L 85 18 L 85 28 L 25 68 Z"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.5"
            />
            <path d="M 5 56 L 25 78 L 25 68 L 5 45 Z" fill="#F1F5F9" />

            {/* Wooden Rubber Stamp (Turned Wood Handle + Brass Ferrule) */}
            <g transform="translate(68, 8)">
              {/* Stamp Base Block */}
              <path
                d="M 4 38 L 24 30 L 32 38 L 12 46 Z"
                fill="#B45309"
                stroke="#78350F"
                strokeWidth="1.2"
              />
              <path
                d="M 4 38 L 4 43 L 12 51 L 32 43 L 32 38 Z"
                fill="#92400E"
                stroke="#78350F"
                strokeWidth="1.2"
              />
              {/* Brass Ferrule Collar */}
              <ellipse cx="18" cy="33" rx="5" ry="2.5" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
              {/* Turned Wooden Knob Handle */}
              <path
                d="M 15 33 C 13 22, 10 16, 14 8 C 16 4, 20 4, 22 8 C 26 16, 23 22, 21 33 Z"
                fill="url(#woodGrad)"
                stroke="#92400E"
                strokeWidth="1"
              />
              <ellipse cx="18" cy="7" rx="4.5" ry="3.5" fill="#D97706" stroke="#92400E" strokeWidth="1" />
            </g>
          </g>

          {/* Floating Hourglass Translucent Card with Upward Dashed Arrow */}
          <g transform="translate(162, 42)">
            {/* Card Base */}
            <rect
              x="0"
              y="0"
              width="36"
              height="40"
              rx="9"
              fill="#FFFFFF"
              stroke="#DBEAFE"
              strokeWidth="1.5"
              filter="drop-shadow(0 4px 10px rgba(37,99,235,0.12))"
            />
            {/* Blue Hourglass Icon */}
            <path
              d="M 12 11 L 24 11 L 19 19 L 24 27 L 12 27 L 17 19 Z"
              fill="#EEF4FF"
              stroke="#2563EB"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="23" r="1.5" fill="#2563EB" />

            {/* Curved Dashed Upward Arrow */}
            <path
              d="M 2 46 C 12 52, 24 48, 28 36"
              stroke="#2563EB"
              strokeWidth="1.5"
              strokeDasharray="2.5 2.5"
              fill="none"
              strokeLinecap="round"
            />
            <path d="M 26 36 L 28 34 L 30 38" stroke="#2563EB" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          </g>

          {/* Gradients */}
          <defs>
            <linearGradient id="woodGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (number === "02") {
    // ─── Challenge 02: Departmental Silos (Inter-Agency Data Mesh) ───
    return (
      <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center select-none pointer-events-none">
        <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[190px] drop-shadow-md">
          {/* Base Pedestal */}
          <ellipse cx="120" cy="148" rx="85" ry="30" fill="#FAF6EE" stroke="#EFE6D5" strokeWidth="1.5" />
          <ellipse cx="120" cy="144" rx="70" ry="22" fill="#FFFFFF" opacity="0.9" />

          {/* Left Silo Database Cylinder */}
          <g transform="translate(48, 65)">
            <ellipse cx="25" cy="15" rx="20" ry="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M 5 15 L 5 45 C 5 50, 45 50, 45 45 L 45 15 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <ellipse cx="25" cy="30" rx="20" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
            <ellipse cx="25" cy="45" rx="20" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
            <circle cx="25" cy="22" r="2" fill="#2563EB" />
          </g>

          {/* Right Silo Database Cylinder */}
          <g transform="translate(142, 65)">
            <ellipse cx="25" cy="15" rx="20" ry="8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M 5 15 L 5 45 C 5 50, 45 50, 45 45 L 45 15 Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <ellipse cx="25" cy="30" rx="20" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
            <ellipse cx="25" cy="45" rx="20" ry="7" fill="none" stroke="#CBD5E1" strokeWidth="1.2" />
            <circle cx="25" cy="22" r="2" fill="#2563EB" />
          </g>

          {/* Glowing Center Bridge: Real-Time Data Pipeline Mesh */}
          <path
            d="M 92 88 C 105 76, 135 76, 148 88"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 92 102 C 105 114, 135 114, 148 102"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeDasharray="4 3"
            strokeLinecap="round"
            fill="none"
          />

          {/* Center Interoperability Hub Card */}
          <g transform="translate(104, 76)">
            <rect x="0" y="0" width="32" height="32" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" filter="drop-shadow(0 4px 12px rgba(37,99,235,0.2))" />
            <circle cx="16" cy="16" r="4" fill="#2563EB" />
            <line x1="8" y1="16" x2="24" y2="16" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="8" x2="16" y2="24" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        </svg>
      </div>
    );
  }

  if (number === "03") {
    // ─── Challenge 03: Lack of Transparency (Cryptographic Audit Trails & SLAs) ───
    return (
      <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center select-none pointer-events-none">
        <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[190px] drop-shadow-md">
          {/* Base Pedestal */}
          <ellipse cx="120" cy="148" rx="85" ry="30" fill="#FAF6EE" stroke="#EFE6D5" strokeWidth="1.5" />
          <ellipse cx="120" cy="144" rx="70" ry="22" fill="#FFFFFF" opacity="0.9" />

          {/* Cryptographic Ledger Block */}
          <g transform="translate(68, 62)">
            <rect x="0" y="0" width="104" height="68" rx="12" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" filter="drop-shadow(0 6px 16px rgba(15,23,42,0.06))" />
            {/* Hash Lines */}
            <line x1="16" y1="20" x2="52" y2="20" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
            <line x1="16" y1="28" x2="44" y2="28" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="36" x2="60" y2="36" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="16" y1="48" x2="72" y2="48" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3 2" strokeLinecap="round" />
          </g>

          {/* Prominent Verified Shield Seal (Blue + Green Check) */}
          <g transform="translate(138, 70)">
            <rect x="0" y="0" width="44" height="50" rx="12" fill="#EEF4FF" stroke="#2563EB" strokeWidth="2" filter="drop-shadow(0 4px 12px rgba(37,99,235,0.22))" />
            <path
              d="M 22 14 L 32 18 C 32 28, 22 34, 22 34 C 22 34, 12 28, 12 18 Z"
              fill="#2563EB"
            />
            {/* White Check inside Shield */}
            <path d="M 18 24 L 21 27 L 27 21" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    );
  }

  if (number === "04") {
    // ─── Challenge 04: Legacy Tech Debt (Cloud-Native API Modernization) ───
    return (
      <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center select-none pointer-events-none">
        <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[190px] drop-shadow-md">
          {/* Base Pedestal */}
          <ellipse cx="120" cy="148" rx="85" ry="30" fill="#FAF6EE" stroke="#EFE6D5" strokeWidth="1.5" />
          <ellipse cx="120" cy="144" rx="70" ry="22" fill="#FFFFFF" opacity="0.9" />

          {/* Floating Cloud Base */}
          <g transform="translate(65, 55)">
            <path
              d="M 30 55 C 15 55, 5 45, 5 32 C 5 22, 14 14, 25 13 C 28 5, 38 0, 50 0 C 65 0, 77 10, 80 22 C 90 22, 100 30, 100 40 C 100 50, 90 55, 80 55 Z"
              fill="#FFFFFF"
              stroke="#BAE6FD"
              strokeWidth="2"
              filter="drop-shadow(0 8px 20px rgba(56,189,248,0.18))"
            />
            {/* Modern Microservices Containers */}
            <g transform="translate(32, 16)">
              <rect x="0" y="0" width="18" height="18" rx="4" fill="#2563EB" stroke="#1D4ED8" strokeWidth="1.2" />
              <rect x="24" y="0" width="18" height="18" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
              <rect x="12" y="22" width="18" height="18" rx="4" fill="#EEF4FF" stroke="#2563EB" strokeWidth="1.2" />
              <circle cx="21" cy="31" r="2" fill="#2563EB" />
            </g>
          </g>

          {/* Modern API Endpoint Connectors */}
          <line x1="50" y1="120" x2="85" y2="105" stroke="#2563EB" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
          <line x1="190" y1="120" x2="155" y2="105" stroke="#38BDF8" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
          <circle cx="50" cy="120" r="4" fill="#2563EB" />
          <circle cx="190" cy="120" r="4" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  // ─── Challenge 05: Digital Exclusion (Omnichannel Assisted Citizen Access) ───
  return (
    <div className="relative w-full h-[180px] sm:h-[200px] flex items-center justify-center select-none pointer-events-none">
      <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full max-h-[190px] drop-shadow-md">
        {/* Base Pedestal */}
        <ellipse cx="120" cy="148" rx="85" ry="30" fill="#FAF6EE" stroke="#EFE6D5" strokeWidth="1.5" />
        <ellipse cx="120" cy="144" rx="70" ry="22" fill="#FFFFFF" opacity="0.9" />

        {/* Smartphone Citizen Terminal */}
        <g transform="translate(68, 52)">
          <rect x="0" y="0" width="44" height="76" rx="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" filter="drop-shadow(0 6px 14px rgba(15,23,42,0.1))" />
          <rect x="4" y="6" width="36" height="58" rx="4" fill="#F8FAFC" />
          {/* Avatar & Civic Services List */}
          <circle cx="22" cy="18" r="6" fill="#EEF4FF" stroke="#2563EB" strokeWidth="1.5" />
          <rect x="10" y="30" width="24" height="4" rx="2" fill="#2563EB" />
          <rect x="10" y="38" width="18" height="3" rx="1.5" fill="#CBD5E1" />
          <rect x="10" y="45" width="20" height="3" rx="1.5" fill="#CBD5E1" />
          <circle cx="22" cy="69" r="2.5" fill="#94A3B8" />
        </g>

        {/* Assisted CSC Center Kiosk Terminal & Vernacular Voice Wave */}
        <g transform="translate(132, 60)">
          <rect x="0" y="0" width="48" height="54" rx="8" fill="#EEF4FF" stroke="#2563EB" strokeWidth="1.8" />
          <circle cx="24" cy="20" r="8" fill="#2563EB" />
          <path d="M 18 20 Q 24 14 30 20" stroke="#FFFFFF" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Voice Soundwaves */}
          <path d="M 8 36 Q 16 30 24 36 T 40 36" stroke="#2563EB" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

