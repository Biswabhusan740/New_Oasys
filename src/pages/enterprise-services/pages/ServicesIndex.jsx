import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import page_services from "@/content/pages/services/index.json";
import { Reveal } from "../components/ui";
const servicesPage = page_services;
const hero = getSection(servicesPage, "services-hero");
const practices = getSection(servicesPage, "services-practices");
export function ServicesIndex() {
  return <>
      <section className="relative min-h-[820px] overflow-hidden bg-[#17241e] text-white">
        <motion.img
    className="absolute inset-0 h-full w-full object-cover opacity-45"
    src={hero.image.src}
    alt={hero.image.alt}
    initial={{ scale: 1.04 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.6 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d16]/90 via-[#0b1d16]/55 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-end pb-20 md:pb-28">
          <h1 className="max-w-5xl text-[clamp(2rem,1.35rem+2.9vw,3.5rem)] font-semibold leading-[1.12] tracking-[-.03em]">
            {hero.headingLine}
            <br />
            {hero.headingAccent}
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-white/70">
            {hero.description}
          </p>
        </div>
      </section>
      <section className="shell section-space">
        <Reveal className="max-w-4xl">
          <h2 className="section-title">{practices.heading}</h2>
        </Reveal>
        <div className="mt-20 border-t border-black/15">
          {practices.items.map((service) => <Link
    key={service.href}
    to={service.href}
    className="group grid items-center gap-6 border-b border-black/15 py-7 md:grid-cols-[1fr_240px_40px]"
  >
              <span className="text-2xl font-medium md:text-4xl">{service.name}</span>
              <span className="hidden h-20 overflow-hidden md:block">
                <img
    className="h-full w-full object-cover opacity-0 transition duration-500 group-hover:opacity-100"
    src={service.image}
    alt=""
  />
              </span>
              <span className="text-right text-2xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>)}
        </div>
      </section>
    </>;
}
export default ServicesIndex;
