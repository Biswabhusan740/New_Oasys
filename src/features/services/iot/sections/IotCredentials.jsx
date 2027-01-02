import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { SectionTitle } from "../components/IotSectionTitle";
import { Marquee } from "../components/IotMarquee";

const partnersContent = getSection(page, "iot-partners");

const PARTNERS = partnersContent.partners.map((p) => ({ ...p, logo: resolveAsset(p.logo) }));

/* Real certificate logos already in the CMS. Reconfirm certificate validity and logo permissions before launch. */
const CREDENTIALS = partnersContent.credentials.map((c) => ({ ...c, img: c.image }));

function PartnerLogo({ p }) {
  return (
    <div className="iot-logo flex h-[84px] min-w-[190px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#0B2039]/8 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      <img src={p.logo} alt={p.name} loading="lazy" className="max-h-9 w-auto max-w-[120px] object-contain" />
      {p.label && <span className="text-[15px] font-semibold text-[#475569]" style={HEADING}>{p.label}</span>}
    </div>
  );
}

function CredentialLogo({ c }) {
  return (
    <div className="iot-logo flex shrink-0 flex-col items-center gap-3">
      <span className="grid h-24 w-24 place-items-center overflow-hidden rounded-full bg-white p-3 shadow-[0_14px_32px_-20px_rgba(11,32,57,0.5)] ring-1 ring-[#0B2039]/6">
        <img src={c.img} alt={`${c.code} certification`} loading="lazy" className="h-full w-full object-contain" />
      </span>
      <span className="whitespace-nowrap text-[13px] font-semibold text-[#0B2039]">{c.code}</span>
    </div>
  );
}

export function Credentials() {
  return (
    <section className="relative overflow-hidden pb-14 pt-8 lg:pb-16" style={{ background: "linear-gradient(180deg,#ffffff 0%,#EAF3FA 30%,#EAF3FA 78%,#F4F9FE 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-6 h-60 w-[60%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(245,130,32,0.08), rgba(245,130,32,0) 100%)" }} />

      {/* Line 1: Technology Partners */}
      <div className="relative mx-auto max-w-7xl px-6 pt-14 lg:px-8">
        <SectionTitle center mb={32} sub={partnersContent.description}>
          Technology <span className="text-[#0085B5]">Partners</span>
        </SectionTitle>
      </div>
      <div className="relative">
        <Marquee duration={50} repeat={2}>{PARTNERS.map((p) => <PartnerLogo key={p.name} p={p} />)}</Marquee>
      </div>

      {/* Line 2: Certifications */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8" style={{ marginTop: 48 }}>
        <SectionTitle center mb={32}>
          <span className="text-[#0085B5]">Certifications</span>
        </SectionTitle>
      </div>
      <div className="relative">
        <Marquee reverse duration={50} repeat={2}>{CREDENTIALS.map((c) => <CredentialLogo key={c.code} c={c} />)}</Marquee>
      </div>
    </section>
  );
}
