import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { ParallaxPhoto } from "../components/ItInfraParallaxPhoto";
import { SectionTitle } from "../components/ItInfraSectionTitle";

const servicesContent = getSection(page, "infra-services");

/* Pages that do not exist yet point to the contact form; swap `href` once the service pages are live. */
const SERVICES = servicesContent.items.map((s) => ({ ...s, alt: s.imageAlt, image: resolveAsset(s.image) }));

/* The brief gives the journey's title and span only; the six stages follow the scope named in the FAQ
   (assessment, design, implementation, integration, commissioning, maintenance). Please review the wording. */

function ServiceChapter({ s, i }) {
  const flip = i % 2 === 1;
  const internal = s.href.startsWith("/");
  const cta = (
    <>
      <span>{s.cta}</span>
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  const linkClass =
    "group mt-7 inline-flex items-center gap-2 border-b border-[#0085B5]/40 pb-1 text-[15px] font-semibold text-[#0085B5] transition-colors hover:border-[#0085B5] hover:text-[#0B2039]";
  return (
    <article className="grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-16 lg:py-16">
      <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
        <ParallaxPhoto src={s.image} alt={s.alt} className="aspect-[16/11] w-full shadow-[0_40px_80px_-44px_rgba(11,32,57,0.6)]" />
      </div>
      <ScrollReveal className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
        <div
          aria-hidden="true"
          className="select-none font-bold leading-none"
          style={{ ...HEADING, fontSize: "clamp(4.5rem, 8vw, 7.5rem)", color: "transparent", WebkitTextStroke: "1.5px rgba(0,133,181,0.5)" }}
        >
          {String(i + 1).padStart(2, "0")}
        </div>
        <div role="heading" aria-level={3} className="mt-4 font-bold tracking-tight text-[#0B2039]" style={{ ...HEADING, fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)", lineHeight: 1.12 }}>
          {s.title}
        </div>
        <p className="mb-0 mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">{s.body}</p>
        {internal ? (
          <Link to={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</Link>
        ) : (
          <a href={s.href} className={linkClass} style={{ color: "#0085B5" }}>{cta}</a>
        )}
      </ScrollReveal>
    </article>
  );
}

export function Services() {
  return (
    <section id="services" className="relative overflow-x-clip bg-[#F5F8FC] py-20 lg:py-28">
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionTitle>{servicesContent.heading}</SectionTitle>
        <div className="relative mt-6 lg:mt-10">
          {SERVICES.map((s, i) => (
            <ServiceChapter key={s.title} s={s} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
