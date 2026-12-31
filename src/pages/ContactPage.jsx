import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Building2, Clock, Mail, Phone, Radio } from "lucide-react";
import OfficeMap from "../components/contact/OfficeMap";
import EnquiryForm from "../components/contact/EnquiryForm";
import { getContactDetails, getPhone, getEmail, telHref, mailtoHref } from "../services/content/contactDetails";
import { resolveAsset } from "../assets/assetRegistry";
import { getSection } from "@/services/content/pageContent";
import page_contact from "@/content/pages/company/contact.json";

const contactPage = page_contact;
const hero = getSection(contactPage, "contact-hero");
const detailsIntro = getSection(contactPage, "contact-details").intro;
const formAnchor = getSection(contactPage, "contact-enquiry").anchorId;
const locationsAnchor = getSection(contactPage, "contact-locations").anchorId;
const contactHero4k = resolveAsset(hero.media.src);

const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };
const EASE = [0.22, 1, 0.36, 1];

/* Contact details (phone, emails, hours, HQ) come from content/global/contact-details.json; icons are presentation. */
const contact = getContactDetails();
const mainPhone = getPhone("main");
const generalEmail = getEmail("general");
const mediaEmail = getEmail("media");
const CONTACT_ITEMS = [
  { Icon: Phone, label: mainPhone.label, value: mainPhone.display, href: telHref(mainPhone) },
  { Icon: Mail, label: generalEmail.label, value: generalEmail.address, href: mailtoHref(generalEmail) },
  { Icon: Radio, label: mediaEmail.label, value: mediaEmail.address, href: mailtoHref(mediaEmail) },
  { Icon: Clock, label: contact.officeHours.label, value: contact.officeHours.days, sub: contact.officeHours.hours },
  { Icon: Building2, label: contact.headquarters.label, value: contact.headquarters.value },
];

function ContactHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });
  const imgY = useTransform(p, [0, 1], ["0%", "14%"]);
  const imgScale = useTransform(p, [0, 1], [1.02, 1.1]);
  const titleY = useTransform(p, [0, 1], [0, -48]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[540px] w-full items-center overflow-hidden bg-[#F7FAFD] pt-20 sm:min-h-[600px] lg:min-h-[660px] xl:min-h-[700px]"
      style={HEADING_FONT}
    >
      {/* Full-bleed 4K editorial corporate photography with scroll parallax */}
      <motion.img
        src={contactHero4k}
        alt={hero.media.alt}
        style={{ y: imgY, scale: imgScale, objectPosition: "28% center" }}
        className="pointer-events-none absolute inset-0 h-[116%] w-full object-cover will-change-transform"
      />

      {/* Seamless horizontal mist-blue-to-white atmospheric fade for the right-side headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(247,250,253,0) 40%, rgba(236,244,251,0.58) 54%, rgba(244,249,253,0.9) 66%, #F9FCFF 79%, #FFFFFF 100%)",
        }}
      />
      {/* Mobile subtle readability wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(247,250,253,0.72) 55%, rgba(255,255,255,0.96) 100%)",
        }}
      />
      {/* Gentle bottom fade into the contact details band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{
          background: "linear-gradient(180deg, rgba(244,249,253,0) 0%, rgba(244,249,253,0.92) 78%, #F4F9FD 100%)",
        }}
      />

      {/* Headline positioned cleanly in the right airy space */}
      <div className="relative z-10 mx-auto flex w-[min(1280px,calc(100%-40px))] items-end justify-center pb-12 pt-44 md:w-[min(1280px,calc(100%-96px))] md:items-center md:justify-end md:py-0">
        <motion.div
          style={{ y: titleY }}
          className="text-center will-change-transform md:w-[42%] md:text-left lg:w-[36%]"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="m-0 font-bold leading-[1.05] tracking-[-0.025em] text-[#0F2A45]"
            style={{
              ...HEADING_FONT,
              fontSize: "clamp(46px, 5.2vw, 74px)",
            }}
          >
            {hero.headingLine}{" "}
            <span className="relative inline-block whitespace-nowrap">
                            {hero.headingAccent}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 14"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-2 left-0 h-3 w-full sm:-bottom-2.5 sm:h-3.5"
              >
                <motion.path
                  d="M4 10.5C34 3.5 84 2.5 116 8.5"
                  fill="none"
                  stroke="#F58220"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
                />
              </svg>
            </span>
          </motion.h1>
        </motion.div>
      </div>
    </section>
  );
}

function ContactDetailsStrip() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 85, damping: 24, mass: 0.5 });
  const washLeftY = useTransform(p, [0, 1], [-40, 45]);
  const washRightY = useTransform(p, [0, 1], [35, -45]);

  const call = CONTACT_ITEMS[0];
  const hours = CONTACT_ITEMS[3];
  const rows = [CONTACT_ITEMS[1], CONTACT_ITEMS[2], CONTACT_ITEMS[4]];

  return (
    <section
      ref={ref}
      className="relative overflow-x-clip py-14 sm:py-16 lg:py-20"
      style={{ ...HEADING_FONT, background: "transparent" }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 h-[300px] w-[300px] rounded-full will-change-transform"
        style={{ y: washLeftY, background: "radial-gradient(circle, rgba(0,133,181,0.12) 0%, rgba(0,133,181,0) 70%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-[320px] w-[320px] rounded-full will-change-transform"
        style={{ y: washRightY, background: "radial-gradient(circle, rgba(245,130,32,0.11) 0%, rgba(245,130,32,0) 70%)" }}
      />

      <div className="relative z-10 mx-auto w-[min(1180px,calc(100%-36px))] md:w-[min(1180px,calc(100%-80px))]">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="m-0 mx-auto max-w-2xl text-center text-[17px] leading-[1.65] text-[#3F4E5F] sm:text-[18px]"
          style={{ paddingBottom: 44 }}
        >
          {detailsIntro}
        </motion.p>

        {/* One continuous contact panel: the phone line leads, the rest follow as a quiet list */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="grid overflow-hidden bg-white lg:grid-cols-[1.05fr_1fr]"
          style={{
            borderRadius: 44,
            border: "1px solid rgba(15,42,69,0.07)",
            boxShadow: "0 40px 80px -48px rgba(0,133,181,0.35), 0 18px 40px -30px rgba(15,42,69,0.2)",
          }}
        >
          {/* Lead: phone + hours */}
          <div
            className="relative flex flex-col justify-between"
            style={{
              padding: "clamp(28px, 4vw, 52px)",
              gap: 36,
              background:
                "radial-gradient(90% 80% at 0% 0%, rgba(0,133,181,0.16) 0%, rgba(0,133,181,0) 60%), radial-gradient(70% 70% at 100% 100%, rgba(245,130,32,0.12) 0%, rgba(245,130,32,0) 65%), linear-gradient(160deg, #EAF4FC 0%, #F7FBFE 100%)",
            }}
          >
            <div>
              <div className="flex items-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-full bg-white"
                  style={{ color: "#0085B5", boxShadow: "0 8px 18px -10px rgba(0,133,181,0.5)" }}
                >
                  <Phone className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span className="text-[14px] font-bold text-[#5E6D7E]">{call.label}</span>
              </div>
              <a
                href={call.href}
                className="group mt-6 inline-block no-underline"
                style={{
                  color: "#0F2A45",
                  fontSize: "clamp(30px, 3.6vw, 46px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                }}
              >
                <span className="transition-colors duration-300 group-hover:text-[#0085B5]">{call.value}</span>
                <span
                  className="mt-3 block h-[3px] origin-left rounded-full transition-transform duration-500 group-hover:scale-x-100"
                  style={{ width: 64, background: "#F58220", transform: "scaleX(0.55)" }}
                />
              </a>
            </div>

            <div className="flex items-start gap-3.5">
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full"
                style={{ background: "rgba(245,130,32,0.14)", color: "#D96B10" }}
              >
                <Clock className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </span>
              <div>
                <div className="text-[12.5px] font-bold text-[#5E6D7E]">{hours.label}</div>
                <div className="mt-1 text-[16px] font-bold leading-snug text-[#0F2A45]">{hours.value}</div>
                <div className="text-[14px] leading-snug text-[#5A6776]">{hours.sub}</div>
              </div>
            </div>
          </div>

          {/* Quiet list */}
          <ul className="m-0 flex list-none flex-col justify-center p-0" style={{ padding: "clamp(12px, 2vw, 24px)" }}>
            {rows.map(({ Icon, label, value, href }, idx) => {
              const Tag = href ? "a" : "div";
              return (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.55, delay: 0.1 + idx * 0.09, ease: EASE }}
                  className="m-0"
                  style={{
                    backgroundImage:
                      idx < rows.length - 1
                        ? "linear-gradient(90deg, rgba(15,42,69,0) 0%, rgba(15,42,69,0.12) 18%, rgba(15,42,69,0.12) 82%, rgba(15,42,69,0) 100%)"
                        : "none",
                    backgroundSize: "100% 1px",
                    backgroundPosition: "bottom",
                    backgroundRepeat: "no-repeat",
                  }}
                >
                  <Tag
                    {...(href ? { href } : {})}
                    className="group flex items-center no-underline"
                    style={{ gap: 18, padding: "clamp(18px, 2.2vw, 26px) clamp(14px, 2vw, 24px)", color: "#0F2A45" }}
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:scale-105"
                      style={{ background: "rgba(0,133,181,0.1)", color: "#0085B5" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-bold leading-tight text-[#5E6D7E]">{label}</span>
                      <span
                        className="mt-1.5 block break-words text-[17px] font-bold leading-snug transition-colors duration-300 group-hover:text-[#0085B5]"
                      >
                        {value}
                      </span>
                    </span>
                    {href && (
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 -translate-x-1 text-[#0085B5] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        strokeWidth={2}
                      />
                    )}
                  </Tag>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}

const ContactPage = () => (
  <div
    style={{
      ...HEADING_FONT,
      background:
        "linear-gradient(180deg, #F4F9FD 0%, #EEF5FC 32%, #F6FAFE 68%, #EDF5FC 100%)",
    }}
  >
    <ContactHero />
    <ContactDetailsStrip />
    <EnquiryForm id={formAnchor} />
    <OfficeMap id={locationsAnchor} />
  </div>
);

export default ContactPage;
