import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import infraPage from "@/content/pages/services/it-infrastructure.json";
import "./HomeTrustShowcase.css";

const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

const clientsContent = getSection(infraPage, "infra-clients");
const partnersContent = getSection(infraPage, "infra-partners");

const CLIENTS = clientsContent.items;
const PARTNERS = partnersContent.partners.map((p) => ({
  ...p,
  logo: resolveAsset(p.logo),
}));
const CREDENTIALS = partnersContent.credentials.map((c) => ({
  ...c,
  img: c.image,
}));

function Marquee({ children, reverse = false, duration = 56, repeat = 1 }) {
  return (
    <div className="hts-marquee">
      <div
        className={`hts-marquee__track ${reverse ? "is-reverse" : ""}`}
        style={{ animationDuration: `${duration}s` }}
      >
        {[0, 1].map((k) => (
          <div
            key={k}
            className="flex shrink-0 items-center gap-6 pr-6"
            aria-hidden={k === 1 ? "true" : undefined}
          >
            {Array.from({ length: repeat }, (_, r) => (
              <div key={r} className="flex shrink-0 items-center gap-6">
                {children}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function ClientLogo({ c }) {
  return (
    <div className="hts-logo-card flex h-[76px] shrink-0 items-center gap-4 rounded-2xl border border-[#0B2039]/10 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      {c.logo ? (
        <img
          src={c.logo}
          alt={`${c.name} logo`}
          loading="lazy"
          className="h-10 w-auto max-w-[120px] shrink-0 object-contain"
        />
      ) : (
        <span
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white"
          style={{
            ...HEADING_FONT,
            background: "linear-gradient(135deg, #0085B5, #0F2A45)",
          }}
        >
          {c.mark}
        </span>
      )}
      <span
        className="whitespace-nowrap text-[16px] font-bold text-[#0B2039]"
        style={HEADING_FONT}
      >
        {c.name}
      </span>
    </div>
  );
}

function PartnerLogo({ p }) {
  return (
    <div className="hts-logo-card flex h-[84px] min-w-[190px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#0B2039]/8 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      <img
        src={p.logo}
        alt={p.name}
        loading="lazy"
        className="max-h-9 w-auto max-w-[120px] object-contain"
      />
      {p.label && (
        <span
          className="text-[15px] font-semibold text-[#475569]"
          style={HEADING_FONT}
        >
          {p.label}
        </span>
      )}
    </div>
  );
}

function CredentialLogo({ c }) {
  return (
    <div className="hts-logo-card flex shrink-0 flex-col items-center gap-3">
      <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-white p-3 shadow-[0_14px_32px_-20px_rgba(11,32,57,0.5)] ring-1 ring-[#0B2039]/6">
        <img
          src={c.img}
          alt={`${c.code} certification`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B2039]">
        {c.code}
      </span>
    </div>
  );
}

export default function HomeTrustShowcase() {
  const half = Math.ceil(CLIENTS.length / 2);

  return (
    <div className="hts-section">
      {/* ── Organizations We Have Worked With ── */}
      <section className="hts-band-orgs" aria-labelledby="hts-orgs-title">
        <div aria-hidden="true" className="hts-glow-blue" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <h2 id="hts-orgs-title" className="hts-heading" style={{ marginBottom: 32 }}>
            {clientsContent.headingLine}{" "}
            <span>{clientsContent.headingAccent}</span>
          </h2>
        </div>
        <div
          className="relative flex flex-col gap-4"
          aria-label={CLIENTS.map((c) => c.name).join(", ")}
        >
          <Marquee duration={58}>
            {CLIENTS.slice(0, half).map((c) => (
              <ClientLogo key={c.name} c={c} />
            ))}
          </Marquee>
          <Marquee reverse duration={64}>
            {CLIENTS.slice(half).map((c) => (
              <ClientLogo key={c.name} c={c} />
            ))}
          </Marquee>
        </div>
      </section>

      {/* ── Technology Partners (separate line) & Certifications (separate line below) ── */}
      <section className="hts-band-creds" aria-label="Technology Partners and Certifications">
        <div aria-hidden="true" className="hts-glow-orange" />

        {/* Line 1: Technology Partners */}
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="hts-heading" style={{ marginBottom: 30 }}>
            Technology <span>Partners</span>
          </h2>
        </div>
        <div className="relative">
          <Marquee duration={56}>
            {PARTNERS.map((p) => (
              <PartnerLogo key={p.name} p={p} />
            ))}
          </Marquee>
        </div>

        {/* Line 2: Certifications */}
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8" style={{ marginTop: 48 }}>
          <h2 className="hts-heading" style={{ marginBottom: 30 }}>
            <span>Certifications</span>
          </h2>
        </div>
        <div className="relative">
          <Marquee reverse duration={50} repeat={2}>
            {CREDENTIALS.map((c) => (
              <CredentialLogo key={c.code} c={c} />
            ))}
          </Marquee>
        </div>
      </section>
    </div>
  );
}
