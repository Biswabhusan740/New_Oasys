/**
 * Six hand-drawn engineering sketches for the decision journey.
 * One treatment throughout: blue-grey linework (class "ln", drawn on by scroll) + restrained orange details (class "ac").
 * Pure inline SVG — no raster assets, nothing to download.
 */
const SK = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };

const ART = {
  /* Vision — a leader's notebook: a technology-ecosystem sketch on the page */
  vision: (
    <>
      <rect className="ln" x="46" y="26" width="196" height="208" rx="6" />
      <path className="ln" d="M38 56h18M38 88h18M38 120h18M38 152h18M38 184h18M38 216h18" />
      <path className="ln" d="M76 52q10-9 20 0t20 0t20 0" />
      <path className="ln" d="M137 112L100 76M137 112L184 76M137 112L104 160M137 112L186 160" />
      <circle className="ln" cx="100" cy="76" r="9" />
      <circle className="ln" cx="184" cy="76" r="9" />
      <circle className="ln" cx="104" cy="160" r="9" />
      <circle className="ln" cx="186" cy="160" r="9" />
      <circle className="ac" cx="137" cy="112" r="15" />
      <path className="ln" d="M76 196h112M76 210h66" />
      <path className="ln" d="M262 70l46-24l12 22l-46 24z" />
      <path className="ln" d="M274 92l-6 18l18-8" />
      <path className="ln" d="M256 150q28-30 56 0" />
      <path className="ln" d="M306 144l6 6l-10 4" />
    </>
  ),
  /* Strategy — an annotated enterprise architecture */
  strategy: (
    <>
      <rect className="ln" x="40" y="26" width="82" height="38" rx="4" />
      <rect className="ln" x="140" y="26" width="82" height="38" rx="4" />
      <rect className="ln" x="240" y="26" width="82" height="38" rx="4" />
      <path className="ln" d="M81 64v38M181 64v38M281 64v38" />
      <rect className="ln" x="40" y="102" width="282" height="38" rx="4" />
      <rect className="ac" x="52" y="113" width="64" height="16" rx="3" />
      <path className="ln" d="M132 121h150" />
      <path className="ln" d="M96 140v32M181 140v32M266 140v32" />
      <rect className="ln" x="52" y="172" width="88" height="36" rx="4" />
      <rect className="ln" x="138" y="172" width="86" height="36" rx="4" />
      <rect className="ln" x="224" y="172" width="86" height="36" rx="4" />
      <path className="ln" d="M70 190h50M156 190h48M242 190h50" />
      <rect className="sk" x="28" y="90" width="306" height="130" rx="8" strokeDasharray="5 6" />
      <path className="ln" d="M334 40q22 22 0 56" />
      <path className="ln" d="M332 92l4 8l-9-2" />
    </>
  ),
  /* Planning — roadmap, dependencies and milestones */
  planning: (
    <>
      <path className="ln" d="M30 220h310" />
      <path className="ln" d="M70 220v-6M130 220v-6M190 220v-6M250 220v-6M310 220v-6" />
      <rect className="ln" x="40" y="34" width="92" height="24" rx="3" />
      <rect className="ln" x="112" y="76" width="108" height="24" rx="3" />
      <rect className="ln" x="196" y="118" width="102" height="24" rx="3" />
      <rect className="ln" x="252" y="160" width="76" height="24" rx="3" />
      <path className="ln" d="M100 58v30h12M184 100v30h12M240 142v30h12" />
      <path className="ln" d="M52 46h40M124 88h58M208 130h60M264 172h40" />
      <path className="ac" d="M338 40l11 11l-11 11l-11-11z" />
      <path className="ln" d="M30 40l8 8l-8 8l-8-8z" />
    </>
  ),
  /* Execution — a developer workstation */
  execution: (
    <>
      <rect className="ln" x="62" y="22" width="236" height="148" rx="7" />
      <rect className="ln" x="74" y="34" width="212" height="124" rx="3" />
      <path className="ln" d="M180 170v28M146 198h68" />
      <rect className="ln" x="92" y="210" width="176" height="22" rx="5" />
      <path className="ln" d="M110 221h140" />
      <path className="ln" d="M90 54h56M100 68h74M100 82h42M100 96h66M90 110h38" />
      <rect className="ln" x="196" y="50" width="76" height="62" rx="3" />
      <path className="ln" d="M208 102V88M224 102V74M240 102V84M256 102V66" />
      <rect className="ac" x="219" y="74" width="10" height="28" rx="1" />
      <path className="ln" d="M90 134h182" />
      <circle className="ac" cx="98" cy="134" r="3.5" />
      <path className="ln" d="M316 202v-30h26v30q0 7-7 7h-12q-7 0-7-7zM342 180h8q6 0 6 8t-6 8h-8" />
    </>
  ),
  /* Innovation — a digital-twin / geospatial model on an isometric plane */
  innovation: (
    <>
      <path className="ln" d="M180 72L322 142L180 212L38 142z" />
      <path className="ln" d="M73 159.5L215 89.5M109 177L251 107M145 194.5L287 124.5" />
      <path className="ln" d="M73 124.5L215 194.5M109 107L251 177M145 89.5L287 159.5" />
      <path className="ln" d="M180 96l38 19l-38 19l-38-19z" />
      <path className="ln" d="M142 115v38l38 19v-38M218 115v38l-38 19v-38" />
      <path className="ln" d="M256 134l20 10l-20 10l-20-10z" />
      <path className="ln" d="M236 144v22l20 10v-22M276 144v22l-20 10v-22" />
      <path className="ln" d="M180 60v-30" />
      <circle className="ac" cx="180" cy="24" r="8" />
      <ellipse className="sk" cx="180" cy="142" rx="128" ry="64" strokeDasharray="4 7" />
    </>
  ),
  /* Impact — people using public-service technology */
  impact: (
    <>
      <path className="ln" d="M24 222h322" />
      <path className="ln" d="M236 84l54-24l54 24M244 84h92M250 92v42M272 92v42M294 92v42M316 92v42M244 134h92" />
      <rect className="ln" x="148" y="104" width="72" height="104" rx="6" />
      <rect className="ln" x="157" y="114" width="54" height="54" rx="2" />
      <path className="ac-s" d="M169 142l10 10l22-24" />
      <path className="ln" d="M160 208h48" />
      <circle className="ln" cx="84" cy="106" r="14" />
      <path className="ln" d="M54 222v-52q0-24 30-24t30 24v52" />
      <path className="ln" d="M110 168q24-6 38-24" />
      <circle className="ln" cx="282" cy="160" r="12" />
      <path className="ln" d="M258 222v-34q0-18 24-18t24 18v34" />
    </>
  ),
};

export default function JourneyArt({ kind }) {
  return (
    <svg viewBox="0 0 360 260" aria-hidden="true" focusable="false" {...SK}>
      {ART[kind] || ART.vision}
    </svg>
  );
}

export const ART_KEYS = ["vision", "strategy", "planning", "execution", "innovation", "impact"];
