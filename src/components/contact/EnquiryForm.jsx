import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { useDispatch } from "react-redux";
import { Check, Loader2 } from "lucide-react";
import { contactPage } from "../../store/website/websiteThunk";

const EASE = [0.22, 1, 0.36, 1];
const HEADING_FONT = { fontFamily: "Helvetica, Arial, sans-serif" };

const ORG_TYPES = ["Government / Public sector", "PSU", "Enterprise", "Education / Institution", "Start-up", "Other"];
const INTERESTS = [
  "SAP & ERP",
  "e-Governance",
  "Cloud",
  "Cybersecurity",
  "IT Infrastructure",
  "IoT",
  "GIS & Geospatial",
  "Software Development",
  "AI & Analytics",
  "Something else",
];

const STEPS = [
  { title: "You tell us about your need", text: "Share your details and a few lines on what you are looking for." },
  { title: "We route it to the right people", text: "Your message goes to the team that works on that area, not to a general inbox." },
  { title: "A person gets back to you", text: "We reach out on the email or phone number you share to talk it through." },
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
        {required ? <span className="text-[#F58220]"> *</span> : <span className="font-normal text-[#64748B]"> (optional)</span>}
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

const inputCls =
  "h-12 w-full rounded-xl border bg-white px-4 text-[16px] text-[#0F2A45] outline-none transition-all duration-200 placeholder:text-[#94A3B8] focus:border-[#0085B5] focus:shadow-[0_0_0_4px_rgba(0,133,181,0.14)]";

export default function EnquiryForm({ id = "contact-form", contactItems = [] }) {
  const dispatch = useDispatch();
  const sectionRef = useRef(null);
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | failed
  const [sentTo, setSentTo] = useState({ name: "", email: "" });

  /* scroll-linked parallax + the process line that draws as you read */
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 26, mass: 0.5 });
  const blobA = useTransform(p, [0, 1], [-80, 90]);
  const blobB = useTransform(p, [0, 1], [70, -80]);
  const leftY = useTransform(p, [0, 1], [18, -18]);
  const { scrollYProgress: lineP } = useScroll({ target: sectionRef, offset: ["start 70%", "center 40%"] });
  const lineScale = useSpring(lineP, { stiffness: 90, damping: 26 });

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

  const email = contactItems.find((c) => /email/i.test(c.label))?.value || "info@oasystspl.com";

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
      setSentTo({ name: v.firstName.trim(), email: v.email.trim() });
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  };

  const reset = () => {
    setV(EMPTY);
    setErrors({});
    setStatus("idle");
  };

  const borderOf = useMemo(() => (name) => (errors[name] ? "border-[#F59E7A]" : "border-[#CBD5E1]"), [errors]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-28"
      style={{ background: "linear-gradient(180deg, #EAF3FA 0%, #F5F8FC 100%)", ...HEADING_FONT }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full"
        style={{ y: blobA, background: "radial-gradient(circle, rgba(0,133,181,0.16) 0%, rgba(0,133,181,0) 68%)" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 bottom-0 h-[560px] w-[560px] rounded-full"
        style={{ y: blobB, background: "radial-gradient(circle, rgba(245,130,32,0.13) 0%, rgba(245,130,32,0) 66%)" }}
      />

      <div className="relative mx-auto grid w-[min(1240px,calc(100%-40px))] items-start gap-12 md:w-[min(1240px,calc(100%-96px))] lg:grid-cols-12 lg:gap-14">
        {/* human side: why, what happens next */}
        <motion.div style={{ y: leftY }} className="lg:sticky lg:top-28 lg:col-span-5">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="m-0 text-[32px] font-bold leading-[1.1] text-[#0F2A45] sm:text-[46px]"
            style={HEADING_FONT}
          >
            Tell us about <span style={{ color: "#0085B5" }}>your requirement</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="m-0 max-w-md text-[17px] leading-relaxed text-[#475569]"
            style={{ paddingTop: 18 }}
          >
            A few details are enough to begin. The more you share, the better the right person on our team can prepare for the conversation.
          </motion.p>

          <div className="relative mt-10" style={{ paddingLeft: 0 }}>
            <div aria-hidden="true" className="absolute left-[19px] top-5 bottom-5 w-[2px] rounded-full" style={{ background: "rgba(15,42,69,0.1)" }} />
            <motion.div
              aria-hidden="true"
              className="absolute left-[19px] top-5 bottom-5 w-[2px] origin-top rounded-full"
              style={{ scaleY: lineScale, background: "linear-gradient(180deg, #0085B5, #F58220)" }}
            />
            <ol className="m-0 grid list-none gap-8 p-0">
              {STEPS.map((st, i) => (
                <motion.li
                  key={st.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.7 }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: EASE }}
                  className="relative m-0 flex items-start gap-5 p-0"
                >
                  <span
                    className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-[16px] font-bold text-[#0085B5]"
                    style={{ border: "2px solid #0085B5", boxShadow: "0 8px 18px -8px rgba(0,133,181,0.5)" }}
                  >
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[18px] font-bold leading-snug text-[#0F2A45]">{st.title}</div>
                    <p className="m-0 text-[15px] leading-relaxed text-[#475569]" style={{ paddingTop: 4 }}>
                      {st.text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>

        {/* the form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.85, ease: EASE }}
          className="relative lg:col-span-7"
        >
          <div
            className="relative overflow-hidden rounded-[28px] bg-white px-6 py-8 sm:px-10 sm:py-11"
            style={{ border: "1px solid rgba(0,133,181,0.14)", boxShadow: "0 40px 80px -40px rgba(15,42,69,0.3), 0 12px 28px -18px rgba(15,42,69,0.12)" }}
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-36" style={{ background: "radial-gradient(60% 100% at 50% 0%, rgba(0,133,181,0.1) 0%, rgba(0,133,181,0) 100%)" }} />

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
                    style={{ background: "linear-gradient(160deg, #19B1E6, #0085B5)", boxShadow: "0 18px 36px -14px rgba(0,133,181,0.7)" }}
                  >
                    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <motion.path d="M5 12.5l4.5 4.5L19 7.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.35, ease: EASE }} />
                    </svg>
                  </motion.div>
                  <div role="heading" aria-level={3} className="font-bold leading-tight text-[#0F2A45]" style={{ ...HEADING_FONT, fontSize: 32, paddingTop: 28 }}>
                    Thank you{sentTo.name ? `, ${sentTo.name}` : ""}.
                  </div>
                  <div className="max-w-md text-[17px] leading-relaxed text-[#475569]" style={{ paddingTop: 14 }}>
                    Our expert will reach you soon on <strong className="text-[#0F2A45]">{sentTo.email}</strong>.
                  </div>
                  <div style={{ paddingTop: 32 }}>
                    <button type="button" onClick={reset} className="oasys-cta oasys-cta--secondary">
                      <span>Send another enquiry</span>
                    </button>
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
                  style={{ gap: 22 }}
                  aria-describedby="cf-status"
                >
                  <div className="grid sm:grid-cols-2" style={{ gap: 20 }}>
                    <Field id="cf-firstName" label="First name" required error={errors.firstName}>
                      <input id="cf-firstName" autoComplete="given-name" value={v.firstName} onChange={set("firstName")} onBlur={blur("firstName")} aria-invalid={!!errors.firstName} className={`${inputCls} ${borderOf("firstName")}`} placeholder="Your first name" />
                    </Field>
                    <Field id="cf-lastName" label="Last name" required error={errors.lastName}>
                      <input id="cf-lastName" autoComplete="family-name" value={v.lastName} onChange={set("lastName")} onBlur={blur("lastName")} aria-invalid={!!errors.lastName} className={`${inputCls} ${borderOf("lastName")}`} placeholder="Your last name" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 20 }}>
                    <Field id="cf-email" label="Work email" required error={errors.email}>
                      <input id="cf-email" type="email" autoComplete="email" value={v.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!errors.email} className={`${inputCls} ${borderOf("email")}`} placeholder="you@organisation.com" />
                    </Field>
                    <Field id="cf-phone" label="Phone number" required error={errors.phone}>
                      <input id="cf-phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} onBlur={blur("phone")} aria-invalid={!!errors.phone} className={`${inputCls} ${borderOf("phone")}`} placeholder="+91 98765 43210" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 20 }}>
                    <Field id="cf-company" label="Organisation" required error={errors.company}>
                      <input id="cf-company" autoComplete="organization" value={v.company} onChange={set("company")} onBlur={blur("company")} aria-invalid={!!errors.company} className={`${inputCls} ${borderOf("company")}`} placeholder="Where do you work?" />
                    </Field>
                    <Field id="cf-role" label="Your role">
                      <input id="cf-role" autoComplete="organization-title" value={v.role} onChange={set("role")} className={`${inputCls} border-[#CBD5E1]`} placeholder="For example, IT Head" />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2" style={{ gap: 20 }}>
                    <Field id="cf-orgType" label="Type of organisation">
                      <select id="cf-orgType" value={v.orgType} onChange={set("orgType")} className={`${inputCls} border-[#CBD5E1] appearance-none bg-[length:16px] bg-[right_16px_center] bg-no-repeat`} style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%230F2A45' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\")", color: v.orgType ? "#0F2A45" : "#94A3B8" }}>
                        <option value="">Select one</option>
                        {ORG_TYPES.map((o) => (
                          <option key={o} value={o} style={{ color: "#0F2A45" }}>{o}</option>
                        ))}
                      </select>
                    </Field>
                    <Field id="cf-location" label="City and state / country">
                      <input id="cf-location" autoComplete="address-level2" value={v.location} onChange={set("location")} className={`${inputCls} border-[#CBD5E1]`} placeholder="For example, Bhubaneswar, Odisha" />
                    </Field>
                  </div>

                  <fieldset className="m-0 min-w-0 border-0 p-0">
                    <legend className="p-0 text-[14px] font-bold text-[#0F2A45]" style={{ fontSize: 14, lineHeight: 1.3, marginBottom: 10, float: "none", width: "auto" }}>
                      What are you interested in? <span className="font-normal text-[#64748B]">(choose any)</span>
                    </legend>
                    <div className="flex flex-wrap gap-2.5">
                      {INTERESTS.map((it) => {
                        const on = v.interests.includes(it);
                        return (
                          <motion.button
                            key={it}
                            type="button"
                            onClick={() => toggleInterest(it)}
                            aria-pressed={on}
                            whileTap={{ scale: 0.94 }}
                            animate={{ scale: on ? 1.03 : 1 }}
                            transition={{ type: "spring", stiffness: 420, damping: 18 }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 text-[14px] font-bold transition-colors duration-200"
                            style={{
                              borderRadius: 999,
                              border: `1.5px solid ${on ? "#0085B5" : "#CBD5E1"}`,
                              background: on ? "#0085B5" : "#fff",
                              color: on ? "#fff" : "#0F2A45",
                              boxShadow: on ? "0 10px 20px -10px rgba(0,133,181,0.7)" : "none",
                            }}
                          >
                            <AnimatePresence initial={false}>
                              {on && (
                                <motion.span initial={{ width: 0, opacity: 0 }} animate={{ width: 14, opacity: 1 }} exit={{ width: 0, opacity: 0 }} className="inline-flex overflow-hidden">
                                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                                </motion.span>
                              )}
                            </AnimatePresence>
                            {it}
                          </motion.button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <Field id="cf-message" label="Tell us about your requirement" required error={errors.message}>
                    <textarea id="cf-message" rows={5} value={v.message} onChange={set("message")} onBlur={blur("message")} aria-invalid={!!errors.message} className={`${inputCls} ${borderOf("message")} h-auto resize-y py-3 leading-relaxed`} placeholder="What are you trying to achieve, and where are you today?" />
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
                      <span>I agree that OASYS Tech Solutions may contact me about this enquiry using the details above.</span>
                    </label>
                    {errors.consent && (
                      <p role="alert" className="m-0 text-[13px] font-bold text-[#C2410C]" style={{ paddingTop: 6 }}>
                        {errors.consent}
                      </p>
                    )}
                  </div>

                  <div id="cf-status" aria-live="polite" style={{ display: status === "failed" ? "block" : "none" }}>
                    {status === "failed" && (
                      <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl px-4 py-3 text-[15px] leading-relaxed text-[#9A3412]" style={{ background: "#FFF3E8", border: "1px solid #F9C79B" }}>
                        We could not send this just now. Please try again in a moment, or write to us at{" "}
                        <a href={`mailto:${email}`} className="font-bold text-[#0085B5]">{email}</a>.
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
                    <button type="submit" disabled={status === "sending"} className="oasys-cta oasys-cta--primary disabled:opacity-80">
                      <span className="inline-flex items-center gap-2">
                        {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                        {status === "sending" ? "Sending" : "Send enquiry"}
                      </span>
                      {status !== "sending" && <span className="circle" aria-hidden="true">&rarr;</span>}
                    </button>
                    <span className="text-[14px] text-[#64748B]">Fields marked * are required.</span>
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
