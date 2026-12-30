import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Clock, Mail, Phone } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getContactPage } from "../store/website/websiteThunk";
import OfficeMap from "../components/contact/OfficeMap";
import EnquiryForm from "../components/contact/EnquiryForm";
import contactHero4k from "../assets/images/contact/hero-campus-4k.webp";

const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };
const EASE = [0.22, 1, 0.36, 1];

const QUICK_INFO = [
  { Icon: Phone, label: "Phone", value: "+91 674 230 0708", href: "tel:+916742300708", sub: "Mon – Sat, 9:30 AM – 6:30 PM IST" },
  { Icon: Mail, label: "Email", value: "info@oasystspl.com", href: "mailto:info@oasystspl.com", sub: "Drop us an email anytime" },
  { Icon: Clock, label: "Office Hours", value: "9:30 AM – 6:30 PM", href: null, sub: "Monday to Saturday (IST)" },
];

const INTENTS = [
  { label: "Start a project", href: "#contact-form", primary: true },
  { label: "Get support", href: "mailto:info@oasystspl.com?subject=Support%20request" },
  { label: "Explore a partnership", href: "mailto:info@oasystspl.com?subject=Partnership%20enquiry" },
  { label: "Join our team", to: "/contact/careers" },
  { label: "Talk to our media team", href: "mailto:info@oasystspl.com?subject=Media%20enquiry" },
];

function ContactHero({ contactItems }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });
  const blobA = useTransform(p, [0, 1], [0, 120]);
  const blobB = useTransform(p, [0, 1], [0, -90]);
  const photoY = useTransform(p, [0, 1], ["-4%", "10%"]);
  const photoScale = useTransform(p, [0, 1], [1.08, 1.18]);
  const frameY = useTransform(p, [0, 1], [0, -50]);
  const textY = useTransform(p, [0, 1], [0, -40]);
  const noteY = useTransform(p, [0, 1], [0, -90]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden pb-20 pt-40 lg:pb-28"
      style={{ background: "linear-gradient(180deg, #EAF3FA 0%, #F5F8FC 100%)" }}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute -left-40 top-0 h-[560px] w-[560px] rounded-full" style={{ y: blobA, background: "radial-gradient(circle, rgba(0,133,181,0.18) 0%, rgba(0,133,181,0) 68%)" }} />
      <motion.div aria-hidden="true" className="pointer-events-none absolute -right-40 bottom-0 h-[560px] w-[560px] rounded-full" style={{ y: blobB, background: "radial-gradient(circle, rgba(245,130,32,0.16) 0%, rgba(245,130,32,0) 66%)" }} />

      <div className="relative mx-auto grid w-[min(1240px,calc(100%-40px))] items-center gap-14 md:w-[min(1240px,calc(100%-96px))] lg:grid-cols-12">
        <motion.div style={{ y: textY }} className="lg:col-span-7">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="m-0 text-[46px] font-bold leading-[1.04] text-[#0F2A45] sm:text-[68px]"
            style={HEADING_FONT}
          >
            Contact <span style={{ color: "#0085B5" }}>Us</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.12, ease: EASE }}
            className="m-0 max-w-xl text-[18px] leading-relaxed text-[#475569] sm:text-[20px]"
            style={{ paddingTop: 24 }}
          >
            Tell us what you are working on. We will connect you with the right person on our team for enterprise solutions, partnerships or project enquiries.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.24, ease: EASE }} className="mt-9">
            <div className="text-[15px] font-bold text-[#0F2A45]">What can we help you with?</div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {INTENTS.map((it) => {
                if (it.primary) {
                  return (
                    <a key={it.label} href={it.href} className="oasys-cta oasys-cta--primary">
                      <span>{it.label}</span>
                      <span className="circle" aria-hidden="true">&rarr;</span>
                    </a>
                  );
                }
                const cls = "inline-flex items-center rounded-full bg-white px-5 py-2.5 text-[15px] font-bold no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgba(0,133,181,0.6)]";
                const style = { border: "1.5px solid rgba(15,42,69,0.16)", borderRadius: 999, color: "#0F2A45" };
                return it.to ? (
                  <Link key={it.label} to={it.to} className={cls} style={style}>{it.label}</Link>
                ) : (
                  <a key={it.label} href={it.href} className={cls} style={style}>{it.label}</a>
                );
              })}
            </div>
          </motion.div>

          <div style={{ paddingTop: 48 }}>
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.1, delayChildren: 0.45 } } }}
            className="m-0 flex list-none flex-wrap gap-x-9 gap-y-6 p-0"
          >
            {contactItems.map(({ Icon, label, value, sub, href }) => (
              <motion.li key={label} variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }} className="m-0 flex items-start gap-3.5 p-0" style={{ maxWidth: 230 }}>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-[#0085B5]" style={{ boxShadow: "0 10px 22px -12px rgba(0,133,181,0.55)", border: "1px solid rgba(0,133,181,0.16)" }}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#64748B]">{label}</div>
                  {href ? (
                    <a href={href} className="block whitespace-nowrap text-[17px] font-bold leading-snug no-underline transition-opacity hover:opacity-70" style={{ color: "#0F2A45" }}>{value}</a>
                  ) : (
                    <div className="text-[17px] font-bold leading-snug whitespace-nowrap" style={{ color: "#0F2A45" }}>{value}</div>
                  )}
                  <div className="text-[13px] leading-snug text-[#64748B]">{sub}</div>
                </div>
              </motion.li>
            ))}
          </motion.ul>
          </div>
        </motion.div>

        <motion.div style={{ y: frameY }} className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: EASE }}
            className="relative aspect-[4/5] w-full overflow-hidden"
            style={{ borderRadius: "40% 40% 28px 28px / 26% 26% 28px 28px", boxShadow: "0 50px 90px -40px rgba(15,42,69,0.5)", border: "6px solid #fff" }}
          >
            <motion.img src={contactHero4k} alt="The OASYS headquarters campus" className="absolute inset-0 h-[118%] w-full object-cover" style={{ y: photoY, scale: photoScale, objectPosition: "40% center" }} />
            <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(15,42,69,0) 55%, rgba(15,42,69,0.35) 100%)" }} />
          </motion.div>
          <motion.div
            style={{ y: noteY, boxShadow: "0 24px 48px -22px rgba(15,42,69,0.45)", border: "1px solid rgba(0,133,181,0.14)" }}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="absolute -left-4 bottom-10 rounded-2xl bg-white px-5 py-4 sm:-left-10"
          >
            <div className="text-[13px] font-bold text-[#64748B]">Headquarters</div>
            <div className="text-[17px] font-bold text-[#0F2A45]">Bhubaneswar, Odisha</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

const ContactPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getContactPage());
  }, [dispatch]);

  const apiData = useSelector((state) => state?.website?.getcontactPageContentState?.data);
  const contactItems =
    Array.isArray(apiData?.contactSection?.components) && apiData.contactSection.components.length > 0
      ? apiData.contactSection.components.map((item, idx) => ({
          Icon: QUICK_INFO[idx]?.Icon || Phone,
          label: item.label || QUICK_INFO[idx]?.label || "Contact",
          value: item.value || QUICK_INFO[idx]?.value || "",
          sub: item.sub || QUICK_INFO[idx]?.sub || "",
          href:
            item.label?.toLowerCase().includes("email")
              ? `mailto:${item.value}`
              : item.label?.toLowerCase().includes("phone")
              ? `tel:${String(item.value).replace(/\s+/g, "")}`
              : null,
        }))
      : QUICK_INFO;

  return (
    <div className="bg-[#F5F8FC]" style={HEADING_FONT}>
      <ContactHero contactItems={contactItems} />
      <EnquiryForm id="contact-form" contactItems={contactItems} />
      <OfficeMap id="locations" />
    </div>
  );
};

export default ContactPage;
