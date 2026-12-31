import { motion } from "motion/react";
import { getSection } from "@/services/content/pageContent";
import page_product_engineering from "@/content/pages/services/product-engineering.json";


const industries = getSection(page_product_engineering, "product-engineering-industries");

const INDUSTRY_STORIES = industries.items;

export default function IndustriesWeServeSection() {
  return (
    <section
      id="industries-we-serve"
      className="py-20 lg:py-28"
      style={{ background: "#f4f7fc" }}
    >
      <div className="mx-auto w-[min(100%-3rem,1280px)]">
        <div className="max-w-3xl mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#0b1324]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {industries.heading}
          </h2>
          <p
            className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {industries.description}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRY_STORIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.05 }}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0085B8]/40 hover:shadow-md"
            >
              <div className="h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.sector}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3
                  className="text-lg font-bold text-[#0b1324] mb-1.5"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.sector}
                </h3>
                <p
                  className="text-sm leading-relaxed text-slate-600 m-0"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
