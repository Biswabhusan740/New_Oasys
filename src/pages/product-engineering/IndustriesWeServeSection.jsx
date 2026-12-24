import { motion } from "motion/react";

const INDUSTRY_STORIES = [
  {
    id: "tech-electronics",
    sector: "Technology & Electronics",
    headline: "High-Speed Hardware & Micro-Electronics",
    description:
      "Multi-layer PCBs, FPGA/ASIC bring-up, and embedded firmware built for low latency and reliable enterprise performance.",
    image: "/product-engineering/journey_02_architecture.webp"
  },
  {
    id: "manufacturing-industrial",
    sector: "Manufacturing & Industrial Products",
    headline: "Industrial Hardware & Equipment",
    description:
      "Heavy-duty machinery, automated test benches, and ruggedized enclosures built to handle demanding factory environments.",
    image: "/product-engineering/industry_02_manufacturing.webp"
  },
  {
    id: "consumer-products",
    sector: "Consumer Products",
    headline: "Smart Connected Devices",
    description:
      "Turning product ideas into sleek, manufacturable devices with low power usage and reliable cloud connectivity.",
    image: "/product-engineering/industry_05_consumer.webp"
  },
  {
    id: "embedded-connected",
    sector: "Embedded Systems & Connected Devices",
    headline: "Edge Computing & IoT Platforms",
    description:
      "Connected device platforms with edge AI, BLE/Wi-Fi/Cellular/LoRaWAN wireless links, and encrypted cloud telemetry.",
    image: "/product-engineering/journey_01_discovery.webp"
  },
  {
    id: "engineering-product-dev",
    sector: "Engineering & Product Development",
    headline: "Multidisciplinary R&D & Prototyping",
    description:
      "3D CAD mechanical modeling, electrical schematics, firmware, rapid prototyping, and regulatory compliance testing.",
    image: "/product-engineering/journey_04_testing.webp"
  },
  {
    id: "automation-industrial-solutions",
    sector: "Automation & Industrial Solutions",
    headline: "Smart Factory & Robotic Controls",
    description:
      "Custom automation, robotic control systems, PLC integration, vision inspection, and real-time plant telemetry.",
    image: "/product-engineering/hero_robotic_arm.webp"
  },
  {
    id: "new-products",
    sector: "Businesses Developing New Products",
    headline: "From Concept to Market Reality",
    description:
      "Helping teams turn new ideas into working prototypes, pilot runs, and certified production hardware.",
    image: "/product-engineering/journey_03_prototyping.webp"
  },
  {
    id: "modernizing-products",
    sector: "Organizations Modernizing Products",
    headline: "Value Engineering & IoT Upgrades",
    description:
      "Upgrading legacy hardware with modern controllers, cloud connectivity, and lower bill-of-materials cost.",
    image: "/product-engineering/lifecycle_05_plm.webp"
  }
];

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
            Industries We Serve
          </h2>
          <p
            className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Product engineering solutions built for modern hardware, industrial, and connected businesses.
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
