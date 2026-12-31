import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { SectionTitle } from "../components/IotSectionTitle";

const clientsContent = getSection(page, "iot-clients");

const CLIENTS = clientsContent.items;

function ClientLogo({ c }) {
  return (
    <div className="iot-logo flex min-h-[88px] w-full items-center gap-4 rounded-2xl border border-[#0F2A45]/10 bg-white px-5 py-4 shadow-[0_12px_30px_-22px_rgba(15,42,69,0.28)] transition-all duration-300 hover:border-[#0085B5]/40 hover:shadow-[0_20px_40px_-20px_rgba(15,42,69,0.24)]">
      {c.logo ? (
        <img src={c.logo} alt={`${c.name} logo`} loading="lazy" className="h-11 w-auto max-w-[100px] shrink-0 object-contain" />
      ) : (
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[12px] font-bold tracking-wide text-white shadow-[0_6px_16px_-6px_rgba(0,133,181,0.55)]"
          style={{ ...HEADING, background: "linear-gradient(135deg,#0085B5,#0F2A45)" }}
        >
          {c.mark}
        </span>
      )}
      <span className="text-left text-[16px] font-bold leading-snug text-[#0F2A45]" style={HEADING}>
        {c.name}
      </span>
    </div>
  );
}

export function Clients() {
  return (
    <section
      className="relative overflow-hidden py-14 lg:py-16"
      style={{ background: "linear-gradient(180deg, #f3f8fc 0%, #f8fbfe 45%, #ffffff 100%)" }}
    >
      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <SectionTitle center mb={36}>
          {`${clientsContent.headingLine} `}<span className="text-[#0085B5]">{clientsContent.headingAccent}</span>
        </SectionTitle>
        <ScrollReveal>
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-label={CLIENTS.map((c) => c.name).join(", ")}
          >
            {CLIENTS.map((c) => (
              <ClientLogo key={c.name} c={c} />
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
