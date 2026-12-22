import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import peopleOLaptop from "../../assets/images/products/people-o-laptop.webp";
import "./people-o-hero.css";

const CAPABILITIES = [
  {
    title: "Workforce Management",
    desc: "Centralized employee records.",
  },
  {
    title: "Attendance & Leave",
    desc: "Simplified time and leave tracking.",
  },
  {
    title: "Payroll Management",
    desc: "Streamlined salary processing.",
  },
  {
    title: "Employee Self-Service",
    desc: "Essential HR services for employees.",
  },
];

export default function PeopleOHero({ onBookDemo }) {
  const sectionRef = useRef(null);
  const copyRef = useRef(null);
  const laptopRef = useRef(null);
  const stripRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(copyRef.current?.children || [], {
        y: 16,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(laptopRef.current, {
        x: 20,
        opacity: 0,
        duration: 0.75,
        delay: 0.08,
        ease: "power2.out",
        clearProps: "transform",
      });

      gsap.from(stripRef.current?.children || [], {
        y: 10,
        opacity: 0,
        duration: 0.5,
        stagger: 0.07,
        delay: 0.2,
        ease: "power2.out",
        clearProps: "transform",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="people-o-hero-seamless overflow-hidden pt-24 pb-4 sm:pt-28 sm:pb-5 lg:pt-28 lg:pb-6"
      aria-labelledby="people-o-hero-heading"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 lg:px-8">
        {/* Two-Column Hero Composition */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-10">
          {/* Left Content Column */}
          <div ref={copyRef} className="w-full lg:w-[46%] shrink-0">
            <h1
              id="people-o-hero-heading"
              className="m-0 text-[#101827]"
              style={{
                fontFamily:
                  "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontSize: "clamp(2.25rem, 4.2vw, 3.75rem)",
                fontWeight: 700,
                lineHeight: 1.12,
                letterSpacing: "-1.5px",
                textWrap: "balance",
              }}
            >
              Simplify HR. Empower People.
              <br />
              <span style={{ color: "#0085B5" }}>Meet People-O.</span>
            </h1>

            <p
              className="mt-6 mb-0 max-w-[500px] text-[17px] sm:text-[18px] text-[#475569] font-normal"
              style={{
                fontFamily:
                  "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                lineHeight: 1.65,
              }}
            >
              Manage your workforce, attendance and payroll in one connected
              platform. Simplify everyday HR operations and empower your
              employees.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
              <button
                type="button"
                onClick={onBookDemo}
                className="oasys-cta oasys-cta--primary"
              >
                <span>Book a Free Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href="#modules"
                className="oasys-cta oasys-cta--secondary"
              >
                Explore Modules
              </a>
            </div>
          </div>

          {/* Right Transparent Laptop Showcase */}
          <div ref={laptopRef} className="w-full lg:w-[54%] min-w-0">
            <div className="people-o-showcase mx-auto max-w-[700px]">
              <img
                src={peopleOLaptop}
                alt="People-O HR and Payroll Management Dashboard on laptop"
                width={1022}
                height={619}
                loading="eager"
                fetchPriority="high"
                className="people-o-laptop-img select-none"
              />
            </div>
          </div>
        </div>

        {/* Compact Integrated Four-Column Capability Strip */}
        <div
          ref={stripRef}
          className="mt-10 py-4 lg:py-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {CAPABILITIES.map((item) => (
            <div key={item.title} className="flex flex-col items-start">
              <span
                aria-hidden="true"
                className="mb-3 block h-[3px] w-7 rounded-full"
                style={{ backgroundColor: "#0085B5" }}
              />
              <h2
                className="m-0 text-[18px] sm:text-[19px] font-semibold text-[#101827] leading-snug"
                style={{
                  fontFamily:
                    "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                }}
              >
                {item.title}
              </h2>
              <p
                className="mt-1.5 mb-0 text-[14px] sm:text-[15px] text-[#475569] leading-[1.6]"
                style={{
                  fontFamily:
                    "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
