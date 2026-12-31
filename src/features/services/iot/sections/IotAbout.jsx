import { resolveAsset } from "@/assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import { HEADING, page } from "../iot.data";
import { ScrollReveal } from "@/features/services/components/motion/ScrollReveal";
import { Lit } from "@/features/services/components/motion/Lit";
import { ParallaxPhoto } from "../components/IotParallaxPhoto";

const aboutContent = getSection(page, "iot-about");

const ABOUT = aboutContent.paragraphs;

export function About() {
  return (
    <section className="relative overflow-x-clip bg-white py-14 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-7">
          <ScrollReveal>
            <h2 className="m-0 text-[28px] font-bold text-[#0F2A45] sm:text-[36px] lg:leading-[1.15]" style={HEADING}>
              {`${aboutContent.headingLine} `}<span className="text-[#0085B5]">{aboutContent.headingAccent}</span>
            </h2>
          </ScrollReveal>
          <div className="mt-8 flex flex-col gap-6 lg:gap-8">
            {ABOUT.map((p, i) => (
              <Lit key={i} className={i === 1 ? "text-[#0F2A45]" : "text-[#475569]"} style={{ fontSize: "clamp(1.05rem, 1.4vw, 1.25rem)", lineHeight: 1.6, fontWeight: i === 1 ? 700 : 400 }}>
                {p}
              </Lit>
            ))}
          </div>
        </div>
        <div className="lg:col-span-5">
          <ParallaxPhoto src={resolveAsset(aboutContent.image)} alt={aboutContent.imageAlt} className="aspect-[4/5] w-full shadow-[0_32px_70px_-30px_rgba(15,42,69,0.4)]" />
        </div>
      </div>
    </section>
  );
}
