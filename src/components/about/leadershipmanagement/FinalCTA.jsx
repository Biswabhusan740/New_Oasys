import { motion } from "motion/react";
import { ArrowRight } from 'lucide-react';
import BlueprintGrid from "../../../common/BlueprintGrid";
import useSiena from "../../../common/customHooks/useSiena";
import HexLayer from "../../../common/HexLayer";
import { useNavigate } from "react-router-dom";
function FinalCTA({title,blueTitle,subTitle,ctaButton1,ctaButton2,ctaButton2link,ctaButton1link}) {
  const navigate = useNavigate();
      const { layer } = useSiena();
  return (
    <section className="relative py-5 flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #ffffff 0%, #EBF5FF 40%, #D6EAFF 100%)' }}>

      <div className="absolute inset-0" style={layer(5)}><BlueprintGrid /></div>
      <div className="absolute inset-0" style={layer(10)}><HexLayer /></div>

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 70% 60% at 50% 40%, rgba(251,146,60,0.06) 0%, transparent 55%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 55% 50% at 50% 60%, rgba(11,92,173,0.14) 0%, transparent 60%)',
      }} />
      {[160, 280, 420].map((r, i) => (
        <motion.div key={i} className="absolute rounded-full pointer-events-none"
          style={{ width: r, height: r, left: '50%', top: '40%',
            transform: 'translate(-50%,-50%)',
            border: `1px solid rgba(11,92,173,${0.05 - i * 0.012})` }}
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 6 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }} />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
 

        <div style={layer(3)}>
          {/* {['Join', 'the people', 'building', "what's next."].map((line, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 44, filter: 'blur(16px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.05, delay: i * 0.16, ease: [0.22, 1, 0.36, 1] }}>
              <h2 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800,
                fontSize: 'clamp(3.5rem, 8vw, 7rem)', lineHeight: 1.02, letterSpacing: '-0.03em',
                color: i === 3 ? '#4FD1FF' : '#0D1B2A',
                textShadow: i === 3 ? '0 0 100px rgba(79,209,255,0.40)' : 'none' }}>
                {line}
              </h2>
            </motion.div>
          ))} */}
          <div>
          {/* {['Great partnerships', 'start with a'].map((line, i) => ( */}
            <motion.div
              initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 * 0.13, ease: [0.22, 1, 0.36, 1] }}>
              <h1 className="leading-[1.10] tracking-tight"
                style={{ fontWeight: 700,
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)',
                //   textShadow: '0 2px 24px rgba(0,0,0,0.40)',
                  color:"#000" }}>
                {/* {line} */}
                {title}
                
              </h1>
            </motion.div>
          {/* ))} */}
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="leading-[1.10] tracking-tight"
              style={{ fontWeight: 700,
                fontSize: 'clamp(2.4rem, 4.2vw, 3.8rem)', color: '#4FD1FF',
                 }}>
                    {blueTitle}
              {/* conversation. */}
            </h1>
          </motion.div>
        </div>

        </div>

        <motion.p className="mt-10 mb-14"
          style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: 'rgba(13,27,42,0.60)',
            fontSize: '1.1rem', lineHeight: 1.82 }}
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.8 }}>
          {subTitle}
        </motion.p>

        <motion.div className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.75 }}>
          <motion.button
            className="oasys-cta oasys-cta--primary relative overflow-hidden mb-3"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(ctaButton1link || "/contact")}
          >
            <span className="absolute inset-0 rounded-full"
              style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.15) 0%, transparent 60%)' }} />
            <span className="relative">{ctaButton1 || "Schedule Executive Briefing"}</span>
            <ArrowRight className="w-5 h-5 relative" />
          </motion.button>

          <motion.button
            className="oasys-cta oasys-cta--secondary mb-3"
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(ctaButton2link || "/platforms")}
          >
            {ctaButton2 || "Explore Platforms"}
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
export default FinalCTA;