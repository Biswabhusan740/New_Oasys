import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { SectionTitle } from "../components/ItInfraSectionTitle";
import { Marquee } from "../components/ItInfraMarquee";

const clientsContent = getSection(page, "infra-clients");

const CLIENTS = clientsContent.items;

function ClientLogo({ c }) {
  return (
    <div className="infra-logo flex h-[76px] shrink-0 items-center gap-4 rounded-2xl border border-[#0B2039]/10 bg-white px-6 shadow-[0_10px_30px_-20px_rgba(11,32,57,0.35)]">
      {c.logo ? (
        <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-10 w-auto max-w-[120px] shrink-0 object-contain" />
      ) : (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white" style={{ ...HEADING, background: "linear-gradient(135deg,#0085B5,#0F2A45)" }}>
          {c.mark}
        </span>
      )}
      <span className="whitespace-nowrap text-[16px] font-bold text-[#0B2039]" style={HEADING}>{c.name}</span>
    </div>
  );
}

export function Clients() {
  const half = Math.ceil(CLIENTS.length / 2);
  return (
    <section className="relative overflow-hidden py-14 lg:py-16" style={{ background: "linear-gradient(180deg,#F5F8FC 0%,#ffffff 30%,#ffffff 100%)" }}>
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-48 w-[72%] -translate-x-1/2" style={{ background: "radial-gradient(closest-side at 50% 50%, rgba(0,133,181,0.1), rgba(0,133,181,0) 100%)" }} />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle center mb={32}>
          {`${clientsContent.headingLine} `}<span className="text-[#0085B5]">{clientsContent.headingAccent}</span>
        </SectionTitle>
      </div>
      <div className="relative flex flex-col gap-4" aria-label={CLIENTS.map((c) => c.name).join(", ")}>
        <Marquee duration={58}>{CLIENTS.slice(0, half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
        <Marquee reverse duration={64}>{CLIENTS.slice(half).map((c) => <ClientLogo key={c.name} c={c} />)}</Marquee>
      </div>
    </section>
  );
}
