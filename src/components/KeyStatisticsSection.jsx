import { motion } from "motion/react";
import { Users, CheckCircle2, Award, HeartHandshake, Zap, ThumbsUp } from "lucide-react";

const STATS = [
  {
    value: "200+",
    label: "Satisfied Clients",
    icon: HeartHandshake,
    description: "Global enterprises and state governments relying on OASYS systems daily.",
  },
  {
    value: "500+",
    label: "Completed Projects",
    icon: CheckCircle2,
    description: "Mission-critical architectures engineered and deployed on time and at scale.",
  },
  {
    value: "14+",
    label: "Years of Excellence",
    icon: Award,
    description: "Over a decade of trusted engineering, sovereign compliance, and innovation.",
  },
  {
    value: "600+",
    label: "Passionate Minds",
    icon: Users,
    description: "World-class architects, AI researchers, and specialized delivery squads.",
  },
  {
    value: "95%",
    label: "Service Efficiency",
    icon: Zap,
    description: "Measured process acceleration and operational optimization across clients.",
  },
  {
    value: "95%",
    label: "Recommendation Likelihood",
    icon: ThumbsUp,
    description: "Client trust reflected in multi-year retained engineering partnerships.",
  },
];

export default function KeyStatisticsSection() {
  return (
    <section className="relative py-20 bg-[#efefef] overflow-hidden border-t border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F2A45]"
            style={{
              fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            Engineering Scale & Operational Trust
          </h2>

          <p
            className="text-base sm:text-lg text-slate-600 leading-relaxed"
            style={{ fontFamily: "Calibri, 'Calibri Web', Georgia, serif" }}
          >
            Measurable excellence delivered across institutional and enterprise landscapes.
          </p>
        </div>

        {/* 6 Key Statistics Grid (Page 9 of Brand Design System) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -4, borderColor: "#0085B8" }}
                className="group p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-[#0085B8]/10"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0085B8]/10 text-[#0085B8] flex items-center justify-center transition-colors duration-300 group-hover:bg-[#F16a22]/10 group-hover:text-[#F16a22]">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>

                {/* Big Metric Numeral in Primary Dark Blue */}
                <div
                  className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0085B8] tracking-tight mb-2 leading-none"
                  style={{
                    fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {stat.value}
                </div>

                {/* Metric Label in Secondary Orange Accent */}
                <h3
                  className="text-lg font-bold text-[#F16a22] mb-2"
                  style={{ fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif" }}
                >
                  {stat.label}
                </h3>

                {/* Brief description in Calibri */}
                <p
                  className="text-sm text-slate-500 leading-relaxed"
                  style={{ fontFamily: "Calibri, 'Calibri Web', Georgia, serif" }}
                >
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
