import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { Check, ChevronDown, Loader2, X } from "lucide-react";
import { contactPage } from "../../store/website/websiteThunk";
import contactConsultImg from "../../assets/images/contact/contact-hero-4k.jpg";

const EASE = [0.22, 1, 0.36, 1];
const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

const ORG_TYPES = [
  "Government Department",
  "Public Sector Undertaking (PSU)",
  "Private Enterprise",
  "Small & Medium Enterprise (SME)",
  "Startup",
  "Educational Institution",
  "Non-Profit Organisation",
  "Other",
];
const SUPPORT_EMAIL = "info@oasystspl.com";
const INTERESTS = [
  "SAP & ERP",
  "E-Governance",
  "Cloud Computing",
  "Cybersecurity",
  "IT Infrastructure",
  "Internet of Things (IoT)",
  "GIS & Geospatial",
  "Software Development",
  "AI & Analytics",
  "Something Else",
];

const EMPTY = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  role: "",
  orgType: "",
  location: "",
  interests: [],
  message: "",
  consent: false,
  website: "", // honeypot, real visitors never see or fill it
};

function validate(v) {
  const e = {};
  if (!v.firstName.trim()) e.firstName = "Please enter your first name";
  if (!v.lastName.trim()) e.lastName = "Please enter your last name";
  if (!v.email.trim()) e.email = "Please enter your work email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "This email does not look right";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) e.phone = "Please enter a phone number";
  else if (digits.length < 7 || digits.length > 15 || /[^\d+\-\s()]/.test(v.phone)) e.phone = "Enter a valid phone number";
  if (!v.company.trim()) e.company = "Please enter your organisation";
  if (!v.message.trim()) e.message = "Please tell us a little about your requirement";
  else if (v.message.trim().length < 10) e.message = "A few more words will help us understand";
  if (!v.consent) e.consent = "Please confirm so we can contact you";
  return e;
}

function Field({ id, label, required, error, children }) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="block text-[14px] font-bold text-[#0F2A45]" style={{ marginBottom: 6, fontWeight: 700, fontSize: 14 }}>
        {label}
        {required ? <span className="text-[#F58220]"> *</span> : <span className="font-normal text-[#64748B]"> (Optional)</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-err`}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="m-0 overflow-hidden text-[13px] font-bold text-[#C2410C]"
            style={{ paddingTop: 6 }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function InterestsDropdown({ selected, onToggle, onClear }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const summary =
    selected.length === 0
      ? "Select one or more services"
      : selected.length <= 2
      ? selected.join(", ")
      : `${selected.slice(0, 2).join(", ")} +${selected.length - 2} more`;

  return (
    <div ref={wrapRef} className="relative z-20 min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-2">
        <label htmlFor="cf-interests-btn" className="block text-[14px] font-bold text-[#0F2A45]">
          What are you interested in?{" "}
          <span className="font-normal text-[#64748B]">(Optional)</span>
        </label>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[12.5px] font-bold text-[#0085B5] transition-colors hover:text-[#0F2A45]"
          >
            <X className="h-3 w-3" />
            Clear ({selected.length})
          </button>
        )}
      </div>

      <button
        id="cf-interests-btn"
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        className={`${inputCls} flex cursor-pointer items-center justify-between gap-2 text-left font-normal ${
          open ? "border-[#0085B5] shadow-[0_0_0_3px_rgba(0,133,181,0.14)]" : "border-[#CBD5E1]/90"
        }`}
        style={{ borderRadius: 12, fontWeight: 400, fontSize: 15 }}
      >
        <span
          className={`truncate ${selected.length ? "text-[#0F2A45]" : "text-[#8E9CAC]"}`}
          style={{ fontWeight: 400, fontSize: 15 }}
        >
          {summary}
        </span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#0F2A45] transition-transform duration-200 ${open ? "rotate-180 text-[#0085B5]" : ""}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-multiselectable="true"
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.18, ease: EASE }}
            className="m-0 mt-1.5 max-h-[250px] list-none overflow-y-auto rounded-2xl border border-[#CBD5E1] bg-white p-1.5 shadow-[0_18px_40px_-18px_rgba(15,42,69,0.28)]"
          >
            {INTERESTS.map((item) => {
              const checked = selected.includes(item);
              return (
                <li key={item} role="option" aria-selected={checked} className="m-0 p-0">
                  <button
                    type="button"
                    onClick={() => onToggle(item)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-0 px-3.5 py-2.5 text-left text-[14.5px] transition-colors ${
                      checked
                        ? "bg-[#EAF4FB] font-bold text-[#0F2A45]"
                        : "bg-transparent font-normal text-[#334155] hover:bg-[#F4F8FC]"
                    }`}
                  >
                    <span>{item}</span>
                    <span
                      aria-hidden="true"
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors ${
                        checked
                          ? "border-[#0085B5] bg-[#0085B5] text-white"
                          : "border-[#CBD5E1] bg-white"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

const inputCls =
  "h-10.5 w-full rounded-xl border bg-[linear-gradient(180deg,#F3F8FC_0%,#FFFFFF_100%)] px-3.5 text-[15px] text-[#0F2A45] shadow-[inset_0_1px_2px_rgba(15,42,69,0.06),0_1px_0_rgba(255,255,255,0.9)] outline-none transition-all duration-200 placeholder:text-[#8E9CAC] focus:border-[#0085B5] focus:bg-white focus:shadow-[0_0_0_3px_rgba(0,133,181,0.14)]";

export default function EnquiryForm({ id = "contact-form" }) {
  const dispatch = useDispatch();
  const sectionRef = useRef(null);
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed

  /* scroll-linked parallax */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.5 });
  const blobA = useTransform(p, [0, 1], [-80, 90]);
  const blobB = useTransform(p, [0, 1], [70, -80]);
  const copyY = useTransform(p, [0, 1], [28, -28]);
  const cardY = useTransform(p, [0, 1], [44, -24]);

  const set = (name) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setV((s) => ({ ...s, [name]: val }));
    if (errors[name]) setErrors((s) => ({ ...s, [name]: undefined }));
  };
  const blur = (name) => () => {
    const e = validate(v);
    setErrors((s) => ({ ...s, [name]: e[name] }));
  };
  const toggleInterest = (item) =>
    setV((s) => ({ ...s, interests: s.interests.includes(item) ? s.interests.filter((i) => i !== item) : [...s.interests, item] }));

  const email = SUPPORT_EMAIL;

  const submit = async (ev) => {
    ev.preventDefault();
    if (status === "sending" || status === "done") return;
    if (v.website) {
      setStatus("done");
      return;
    }
    const found = validate(v);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    const interests = v.interests.length ? v.interests.join(", ") : "General enquiry";
    const message = [
      v.message.trim(),
      "",
      "— Details shared by the visitor —",
      `Role: ${v.role.trim() || "Not shared"}`,
      `Organisation type: ${v.orgType || "Not shared"}`,
      `Location: ${v.location.trim() || "Not shared"}`,
      `Interested in: ${interests}`,
    ].join("\n");
    const payload = {
      first_name: v.firstName.trim(),
      last_name: v.lastName.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
      company: v.company.trim(),
      subject: `Website enquiry: ${interests}`,
      message,
    };
    setStatus("sending");
    try {
      await dispatch(contactPage(payload)).unwrap();
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  const borderOf = useMemo(() => (name) => (errors[name] ? "border-[#E06A3E]" : "border-[#CBD5E1]/90"), [errors]);
  const photoY = useTransform(p, [0, 1], [10, -14]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative overflow-x-clip py-12 lg:py-16"
      style={{
        ...HEADING_FONT,
        background: "transparent",
      }}
    >
      {/* Subtle diagonal atmospheric sky-blue washes */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-0 h-[520px] w-[520px] rounded-full will-change-transform"
        style={{ y: blobA, background: "radial-gradient(circle, rgba(0,133,181,0.14) 0%, rgba(0,133,181,0) 70%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-36 bottom-0 h-[500px] w-[500px] rounded-full will-change-transform"
        style={{ y: blobB, background: "radial-gradient(circle, rgba(110,193,228,0.16) 0%, rgba(110,193,228,0) 70%)" }}
      />

      <div className="relative z-10 mx-auto grid w-[min(1260px,calc(100%-36px))] items-start gap-10 md:w-[min(1260px,calc(100%-80px))] lg:grid-cols-12 lg:gap-12">
        {/* Left editorial column — tighter spacing, no top orange bar, wider slanted photo + reflection */}
        <motion.div style={{ y: copyY }} className="will-change-transform lg:col-span-5">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="m-0 font-bold leading-[1.06] tracking-[-0.02em] text-[#0F2A45]"
            style={{ ...HEADING_FONT, fontSize: "clamp(34px, 3.6vw, 48px)" }}
          >
            Let&rsquo;s understand
            <br />
            your <span style={{ color: "#0085B5" }}>requirements.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE }}
            className="m-0 max-w-md text-[17px] leading-[1.58] text-[#475569]"
            style={{ paddingTop: 10 }}
          >
            Tell us what you&rsquo;re working on, and we&rsquo;ll connect you with the right people.
          </motion.p>

          {/* Slanted smooth-rounded parallelogram photo + snug orange tab + glossy table reflection */}
          <motion.div
            style={{ y: photoY }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
            className="relative mt-5 w-full will-change-transform"
          >
            {/* Wider smooth rounded parallelogram clipPath */}
            <svg width="0" height="0" aria-hidden="true" className="absolute">
              <defs>
                <clipPath id="oasys-slanted-card" clipPathUnits="objectBoundingBox">
                  <path d="M 0.09,0.03 Q 0.105,0 0.145,0 L 0.955,0 Q 0.995,0 0.985,0.06 L 0.895,0.94 Q 0.885,1 0.84,1 L 0.04,1 Q 0,1 0.01,0.94 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Primary photo wrapper (keeps angled orange tab snug to the right edge) */}
            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-1 top-[30%] z-0 h-[56%] w-10 rounded-2xl bg-[#F58220]/70 sm:w-12"
                style={{ transform: "skewX(-12deg)" }}
              />
              <div
                className="relative z-10 aspect-[16/10] w-full overflow-hidden bg-[#E6EFF7]"
                style={{
                  clipPath: "url(#oasys-slanted-card)",
                  WebkitClipPath: "url(#oasys-slanted-card)",
                  boxShadow: "0 20px 44px -26px rgba(15,42,69,0.28)",
                }}
              >
                <img
                  src={contactConsultImg}
                  alt="OASYS consultant discussing project requirements"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "22% 28%" }}
                  loading="lazy"
                />
              </div>
            </div>

            {/* Glossy mirror reflection fading smoothly underneath */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-0 h-16 w-full overflow-hidden sm:h-20"
              style={{
                maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0) 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.12) 48%, rgba(0,0,0,0) 100%)",
              }}
            >
              <div
                className="aspect-[16/10] w-full overflow-hidden"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  transform: "scaleY(-1)",
                  filter: "blur(0.5px)",
                  clipPath: "url(#oasys-slanted-card)",
                  WebkitClipPath: "url(#oasys-slanted-card)",
                }}
              >
                <img
                  src={contactConsultImg}
                  alt=""
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "22% 28%" }}
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Direct conversation callout with crisp vertical orange rule */}
          <div className="relative z-10 -mt-3 flex items-center gap-3 border-l-[3px] border-[#F58220] pl-4">
            <div>
              <div className="text-[16px] font-bold leading-snug text-[#0F2A45]">Prefer a direct conversation?</div>
              <a
                href={`mailto:${email}`}
                className="mt-0.5 inline-block text-[16px] font-bold no-underline transition-colors hover:opacity-75"
                style={{ color: "#0085B5" }}
              >
                {email}
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right soft neumorphic gradient form card */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="relative will-change-transform lg:col-span-7"
        >
          <div
            className="relative rounded-[28px] px-6 py-6 sm:px-8 sm:py-7"
            style={{
              background: "linear-gradient(155deg, #F8FBFF 0%, #FFFFFF 48%, #EEF4FA 100%)",
              border: "1px solid rgba(0,133,181,0.16)",
              boxShadow:
                "16px 20px 44px rgba(15,42,69,0.10), -10px -10px 30px rgba(255,255,255,0.95), inset 0 1px 0 rgba(255,255,255,0.95)",
            }}
          >

            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                    className="grid h-20 w-20 place-items-center rounded-full"
                    style={{ background: "#0085B5", boxShadow: "0 16px 30px -14px rgba(0,133,181,0.55)" }}
                  >
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.35, ease: EASE }} />
                    </svg>
                  </motion.div>
                  <div role="heading" aria-level={3} className="font-bold leading-tight text-[#0F2A45]" style={{ ...HEADING_FONT, fontSize: 32, paddingTop: 28 }}>
                    Thank you for reaching out!
                  </div>
                  <div className="max-w-md text-[17px] leading-relaxed text-[#475569]" style={{ paddingTop: 14 }}>
                    Your enquiry has been received. Our team will get in touch with you.
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  noValidate
                  initial={false}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="relative grid"
                  style={{ gap: 15 }}
                  aria-describedby="cf-status"
                >
                  <div role="heading" aria-level={3} className="font-bold text-[#0F2A45]" style={{ ...HEADING_FONT, fontSize: 21, lineHeight: 1.2 }}>
                    Your Details
                  </div>
                  <div className="grid sm:grid-cols-2" style={{ gap: 14 }}>
                    <Field id="cf-firstName" label="First Name" required error={errors.firstName}>
                      <input id="cf-firstName" autoComplete="given-name" value={v.firstName} onChange={set("firstName")} onBlur={blur("firstName")} aria-invalid={!!errors.firstName} className={`${inputCls} ${borderOf("firstName")}`} placeholder="Enter first name" />
                    </Field>
                    <Field id="cf-lastName" label="Last Name" required error={errors.lastName}>
                      <input id="cf-lastName" autoComplete="family-name" value={v.lastName} onChange={set("lastName")} onBlur={blur("lastName")} aria-invalid={!!errors.lastName} className={`${inputCls} ${borderOf("lastName")}`} placeholder="Enter last name" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 14 }}>
                    <Field id="cf-email" label="Work Email" required error={errors.email}>
                      <input id="cf-email" type="email" autoComplete="email" value={v.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!errors.email} className={`${inputCls} ${borderOf("email")}`} placeholder="you@organisation.com" />
                    </Field>
                    <Field id="cf-phone" label="Phone Number" required error={errors.phone}>
                      <input id="cf-phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} aria-invalid={!!errors.phone} className={`${inputCls} ${borderOf("phone")}`} placeholder="Enter phone number" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 14 }}>
                    <Field id="cf-company" label="Organisation" required error={errors.company}>
                      <input id="cf-company" autoComplete="organization" value={v.company} onChange={set("company")} onBlur={blur("company")} aria-invalid={!!errors.company} className={`${inputCls} ${borderOf("company")}`} placeholder="Enter organisation name" />
                    </Field>
                    <Field id="cf-role" label="Your Role">
                      <input id="cf-role" autoComplete="organization-title" value={v.role} onChange={set("role")} className={`${inputCls} border-[#CBD5E1]/90`} placeholder="Enter designation" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 14 }}>
                    <Field id="cf-orgType" label="Type of Organisation">
                      <select id="cf-orgType" value={v.orgType} onChange={set("orgType")} className={`${inputCls} border-[#CBD5E1]/90 appearance-none bg-[length:16px] bg-[right_14px_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%230F2A45' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", color: v.orgType ? "#0F2A45" : "#8E9CAC" }}>
                        <option value="">Select organisation type</option>
                        {ORG_TYPES.map((o) => (
                          <option key={o} value={o} style={{ color: "#0F2A45" }}>{o}</option>
                        ))}
                      </select>
                    </Field>
                    <Field id="cf-location" label="City and State / Country">
                      <input id="cf-location" autoComplete="address-level2" value={v.location} onChange={set("location")} className={`${inputCls} border-[#CBD5E1]/90`} placeholder="Enter your location" />
                    </Field>
                  </div>

                  <InterestsDropdown
                    selected={v.interests}
                    onToggle={toggleInterest}
                    onClear={() => setV((s) => ({ ...s, interests: [] }))}
                  />

                  <Field id="cf-message" label="Tell us about your requirement" required error={errors.message}>
                    <textarea id="cf-message" rows={3} value={v.message} onChange={set("message")} onBlur={blur("message")} aria-invalid={!!errors.message} className={`${inputCls} ${borderOf("message")} h-auto resize-y py-2.5 leading-relaxed`} placeholder="Briefly describe your project, business requirements or challenges." />
                  </Field>

                  {/* honeypot */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
                    </label>
                  </div>

                  <div>
                    <label className="cursor-pointer text-[15px] leading-relaxed text-[#475569]" style={{ display: "flex", alignItems: "flex-start", gap: 12, fontWeight: 400, margin: 0 }}>
                      <input id="cf-consent" type="checkbox" checked={v.consent} onChange={set("consent")} aria-invalid={!!errors.consent} className="mt-1 h-[18px] w-[18px] shrink-0 cursor-pointer accent-[#0085B5]" />
                      <span>
                        I agree to be contacted by Oasys Tech Solutions regarding my enquiry and acknowledge the{" "}
                        <Link to="/privacy-policy" className="font-bold text-[#0085B5] underline decoration-[#F58220] decoration-2 underline-offset-4">
                          Privacy Policy
                        </Link>
                        .
                      </span>
                    </label>
                    {errors.consent && (
                      <p role="alert" className="m-0 text-[13px] font-bold text-[#C2410C]" style={{ paddingTop: 6 }}>
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div id="cf-status" aria-live="polite" style={{ display: status === "failed" ? "block" : "none" }}>
                    {status === "failed" && (
                      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl px-4 py-3 text-[15px] leading-relaxed text-[#9A3412]" style={{ background: "#FFF3E8", border: "1px solid #F9C79B" }}>
                        We couldn&rsquo;t submit your enquiry. Please try again or contact us at{" "}
                        <a href={`mailto:${email}`} className="font-bold text-[#0085B5]">{email}</a>.
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                    <button type="submit" disabled={status === "sending"} className="oasys-cta oasys-cta--primary disabled:opacity-80">
                      <span className="inline-flex items-center gap-2">
                        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                        {status === "sending" ? "Sending" : "Send Enquiry"}
                      </span>
                      {status !== "sending" && <span className="circle" aria-hidden="true">&rarr;</span>}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
