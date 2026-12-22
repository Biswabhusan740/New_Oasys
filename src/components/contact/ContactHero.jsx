import { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
function ContactHero({
  image,
  title,
  blueTitle,
  subTitle,
}) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  const onMouseMove = useCallback((e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 2,
      y: (e.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center"
      onMouseMove={onMouseMove}>

      <motion.div className="absolute inset-0"
        animate={{ x: mouse.x * 5, y: mouse.y * 5 }}
        transition={{ type: 'spring', stiffness: 45, damping: 22 }}
        style={{ inset: '-12px' }}>
        <motion.img
          src={image}
          alt="Business handshake with city skyline — digital partnership"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: 'center center' }}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1.02, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.div>

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(100deg, rgba(3,12,36,0.92) 0%, rgba(4,16,44,0.86) 22%, rgba(5,20,55,0.72) 42%, rgba(5,20,55,0.40) 60%, rgba(5,20,55,0.12) 78%, transparent 92%)',
      }} />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'linear-gradient(180deg, rgba(3,12,36,0.50) 0%, transparent 22%, transparent 70%, rgba(3,12,36,0.45) 100%)',
      }} />

      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 55% 80% at -5% 50%, rgba(11,92,173,0.20) 0%, transparent 65%)',
      }} />

      <div className="relative z-10 flex flex-col justify-center items-center text-center px-6 lg:px-12 py-28 mx-auto w-full max-w-5xl">

        <div className="mb-7 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 * 0.13, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="leading-[1.10] tracking-tight text-white mb-2"
              style={{
                fontFamily: "var(--font-heading, 'Helvetica Neue', Helvetica, Arial, sans-serif)",
                fontWeight: 700,
                fontSize: 'var(--font-hero-size, clamp(2rem, 1.35rem + 2.9vw, 3.5rem))',
                lineHeight: 'var(--font-hero-line-height, 1.08)',
                letterSpacing: 'var(--font-hero-letter-spacing, -0.035em)',
                textShadow: '0 2px 24px rgba(0,0,0,0.40)'
              }}>
              <span className="block">{title}</span>
              <span className="block mt-1 bg-gradient-to-r from-cyan-400 via-sky-300 to-blue-500 bg-clip-text text-transparent"
                style={{
                  textShadow: 'none',
                  filter: 'drop-shadow(0 0 40px rgba(79,209,255,0.35))'
                }}>
                {blueTitle}
              </span>
            </h1>
          </motion.div>
        </div>

        <motion.p className="mb-10 leading-relaxed text-center mx-auto"
          style={{
            fontFamily: "var(--font-body, Calibri, 'Calibri Web', Candara, 'Segoe UI', Arial, sans-serif)",
            color: 'rgba(255,255,255,0.78)',
            lineHeight: 1.75, maxWidth: 680, fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
            textShadow: '0 1px 8px rgba(0,0,0,0.30)'
          }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.74, ease: [0.22, 1, 0.36, 1] }}>
          {subTitle}
        </motion.p>

        {/* CTAs */}
        <motion.div className="flex flex-wrap gap-3 mb-12"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.92, ease: [0.22, 1, 0.36, 1] }}>

        </motion.div>

      </div>

      <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 0.8 }}>
        <span className="text-[9px] uppercase tracking-[0.22em] font-bold"
          style={{ color: 'rgba(255,255,255,0.40)', fontFamily: "'IBM Plex Sans', sans-serif" }}>Scroll</span>
        <motion.div className="w-px h-10" style={{ background: 'rgba(79,209,255,0.5)' }}
          animate={{ scaleY: [1, 0.3, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
    </section>
  );
}

export default ContactHero;