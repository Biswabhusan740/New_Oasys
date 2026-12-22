import { motion } from "motion/react";
import { Accordion, ArrowLink, ImagePanel, Reveal, SectionHeading } from "./ui";
import OasysFaqSection from "../../../components/common/OasysFaqSection";
function NumberedRows({ items, light = false }) {
  return <div className={`border-t ${light ? "border-white/20" : "border-black/15"}`}>
      {items.map((item, index) => <Reveal
    key={item.title}
    className={`grid gap-4 border-b py-8 md:grid-cols-[64px_.8fr_1.25fr] ${light ? "border-white/20" : "border-black/15"}`}
  >
          <span className={`text-xs ${light ? "text-white/35" : "text-black/35"}`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="text-xl font-medium">{item.title}</h3>
          <div>
            <p className={`leading-7 ${light ? "text-white/60" : "text-black/60"}`}>
              {item.body}
            </p>
            {item.meta && <p className={`mt-4 text-xs font-medium leading-5 ${light ? "text-white/45" : "text-black/45"}`}>
                {item.meta}
              </p>}
          </div>
        </Reveal>)}
    </div>;
}
export function PlatformPage({ data }) {
  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`${data.name} enquiry: ${form.get("service")}`);
    const body = encodeURIComponent(
      `Name: ${form.get("name")}
Email: ${form.get("email")}
Company: ${form.get("company")}
Phone: ${form.get("phone")}

Requirements:
${form.get("requirements")}`
    );
    window.location.href = `mailto:info@oasystspl.com?subject=${subject}&body=${body}`;
  };
  return <>
      <section className="relative min-h-[820px] overflow-hidden bg-[#131c18] text-white">
        <motion.img
    src={data.image}
    alt={data.imageAlt}
    className="absolute inset-0 h-full w-full object-cover opacity-55"
    initial={{ scale: 1.06 }}
    animate={{ scale: 1 }}
    transition={{ duration: 1.4 }}
  />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101713]/95 via-[#101713]/65 to-transparent" />
        <div className="shell relative flex min-h-[820px] flex-col justify-center py-16 md:py-20">
          <div className="max-w-5xl">
            <h1 className="hero-title">{data.title}</h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-white/70">{data.intro}</p>
            <div className="mt-10 flex flex-wrap gap-8">
              <ArrowLink to="#contact" light>Discuss Your ERP Requirements</ArrowLink>
              <ArrowLink to="#services" light>Explore Our Services</ArrowLink>
            </div>
          </div>
        </div>
      </section>

      <section className="shell section-space">
        <SectionHeading label="The advantage" title={`The ${data.name} Advantage`} />
        <div className="mt-20"><NumberedRows items={data.advantages} /></div>
      </section>

      {data.platforms && <section className="bg-[#dedbd2] py-28 md:py-40">
          <div className="shell">
            <SectionHeading
    label="Platform architecture"
    title={`${data.name} Platforms & Deployment Options`}
    intro="We help you compare the available options against your current systems, reporting needs and plans for growth."
  />
            <div className="mt-20"><NumberedRows items={data.platforms} /></div>
          </div>
        </section>}

      <section className="shell section-space">
        <SectionHeading
    label="Business challenge"
    title="Business Challenges We Help Solve"
    intro="When teams spend more time checking figures than acting on them, it is time to review how your systems work together."
  />
        <div className="mt-20 grid gap-px bg-black/15 md:grid-cols-2 lg:grid-cols-5">
          {data.challenges.map((item) => <Reveal key={item.title} className="bg-[#f4f3ef] p-7 lg:min-h-72">
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-5 leading-7 text-black/55">{item.body}</p>
            </Reveal>)}
        </div>
      </section>

      <section id="services" className="bg-[#15231d] py-28 text-white md:py-40">
        <div className="shell">
          <SectionHeading light label="Core services" title={`Our ${data.name} Services`} />
          <div className="mt-20"><NumberedRows items={data.services} light /></div>
          <div className="mt-10"><ArrowLink to="#contact" light>Request an ERP Consultation</ArrowLink></div>
        </div>
      </section>

      <section className="shell section-space">
        <SectionHeading label="Modules and capabilities" title={`${data.name} Modules & Business Capabilities`} />
        <div className="mt-20"><NumberedRows items={data.capabilities} /></div>
        {data.analytics && <Reveal className="mt-16 bg-[#dce6df] p-8 md:p-14">
            <h3 className="text-3xl font-medium">{data.analytics.title}</h3>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-black/60">{data.analytics.body}</p>
            {data.analytics.meta && <p className="mt-6 text-sm font-medium">{data.analytics.meta}</p>}
          </Reveal>}
      </section>

      <section className="grid bg-[#d8db4c] lg:grid-cols-2">
        <div className="p-8 md:p-16 lg:p-20">
          <h2 className="section-title">AI & Automation in {data.name}</h2>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-black/65">{data.ai.intro}</p>
        </div>
        <div className="border-l border-black/15 p-8 md:p-16 lg:p-20">
          {data.ai.items.map((item) => <div key={item.title} className="border-t border-black/20 py-5">
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-black/60">{item.body}</p>
            </div>)}
        </div>
      </section>

      <section className="shell section-space">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <ImagePanel src={data.image} alt={data.imageAlt} className="aspect-[4/5]" />
          <div>
            <h2 className="section-title">What Your Business Can Achieve</h2>
            <div className="mt-10"><NumberedRows items={data.outcomes} /></div>
          </div>
        </div>
      </section>

      <section className="bg-[#e6e2d9] py-28 md:py-40">
        <div className="shell">
          <SectionHeading label="Implementation journey" title={`Our ${data.name} Implementation Approach`} />
          <div className="mt-20"><NumberedRows items={data.approach} /></div>
        </div>
      </section>

      <section className="shell section-space">
        <SectionHeading label="Industries" title={`${data.name} for Your Industry`} />
        <div className="mt-20 grid gap-x-12 md:grid-cols-2">
          {data.industries.map((item) => <Reveal key={item.title} className="border-t border-black/15 py-7">
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="mt-3 leading-7 text-black/60">{item.body}</p>
            </Reveal>)}
        </div>
      </section>

      <section className="bg-[#103629] py-28 text-white md:py-40">
        <div className="shell">
          <SectionHeading light label="Why Oasys" title="The Oasys Advantage" />
          <div className="mt-20"><NumberedRows items={data.reasons} light /></div>
        </div>
      </section>

      <OasysFaqSection faqs={data.faqs} background="#ffffff" />

      <section id="contact" className="bg-[#c4d8cf] py-28 md:py-40">
        <div className="shell grid gap-16 lg:grid-cols-2">
          <div><h2 className="section-title">{data.contactTitle}</h2><p className="mt-7 text-lg leading-8 text-black/60">{data.contactBody}</p></div>
          <form onSubmit={submit} className="grid gap-5">
            <label className="field"><span>Full Name*</span><input name="name" required /></label>
            <label className="field"><span>Work Email*</span><input name="email" type="email" required /></label>
            <div className="grid gap-5 md:grid-cols-2"><label className="field"><span>Company Name*</span><input name="company" required /></label><label className="field"><span>Phone Number</span><input name="phone" type="tel" /></label></div>
            <label className="field"><span>Service Required*</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Consulting & Assessment</option><option>Implementation</option><option>Migration</option><option>Integration</option><option>Support & Optimization</option></select></label>
            <label className="field"><span>Your Requirements*</span><textarea name="requirements" rows={4} required /></label>
            <button type="submit" className="button-dark oasys-cta oasys-cta--primary mt-3 w-fit">Submit Your Enquiry</button>
          </form>
        </div>
      </section>
    </>;
}
export default PlatformPage;
