import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../itInfra.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { Lit } from "@/features/services/components/motion/Lit";
import { ParallaxPhoto } from "../components/ItInfraParallaxPhoto";

const aboutContent = getSection(page, "infra-about");

const ABOUT = aboutContent.paragraphs;

/* The story: the problem and the one answer, read line by line next to a drifting photograph */
export function About() {
  return (
    <section className="relative overflow-x-clip bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <h2 className="m-0 text-3xl font-bold tracking-tight text-[#0B2039] sm:text-4xl lg:text-[44px] lg:leading-[1.08]" style={HEADING}>
                {aboutContent.heading}
              </h2>
            </ScrollReveal>
            <ParallaxPhoto
              src={resolveAsset(aboutContent.image)}
              alt={aboutContent.imageAlt}
              className="mt-10 aspect-[4/5] w-full shadow-[0_40px_80px_-40px_rgba(11,32,57,0.55)]"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center gap-12 lg:col-span-7 lg:gap-20 lg:py-24">
          {ABOUT.map((p, i) => (
            <Lit
              key={i}
              className={i === 1 ? "text-[#0B2039]" : "text-[#475569]"}
              style={{ fontSize: "clamp(1.25rem, 1.9vw, 1.75rem)", lineHeight: 1.45, fontWeight: i === 1 ? 600 : 400 }}
            >
              {p}
            </Lit>
          ))}
        </div>
      </div>
    </section>
  );
}
