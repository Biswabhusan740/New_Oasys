import React, { useEffect, useState } from "react";
import { motion } from 'motion/react';
import { Phone, Mail, Clock} from 'lucide-react';


function ContactInfoCard({contactData}) {
  const [item, setItem] = useState([])
  useEffect(()=>{
    setItem(contactData?.components)
  },[contactData])
  // const items = [
  //   { Icon: Phone, label: 'Phone', value: '+91 674 230 0708', sub: 'Mon – Sat, 9:30 AM – 6:30 PM IST' },
  //   { Icon: Mail, label: 'Email', value: 'info@oasystech.com', sub: 'Drop us an email anytime' },
  //   // { Icon: Linkedin, label: 'LinkedIn', value: 'Oasys Tech Solutions', sub: 'Connect with us on LinkedIn' },
  //   { Icon: Clock, label: 'Office Hours', value: '9:30 AM – 6:30 PM', sub: 'Monday to Saturday' },
  // ];

  return (
    <motion.div className="relative rounded-3xl overflow-hidden h-full"
      style={{ background: 'linear-gradient(145deg, #071428 0%, #0A1E3D 55%, #06101E 100%)',
        boxShadow: '0 20px 60px rgba(7,20,40,0.45), inset 0 1px 0 rgba(255,255,255,0.06)' }}
      initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}>

      {/* Animated dot-wave bg */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" style={{ opacity: 0.07 }}>
        <svg className="w-full h-full">
          <defs><pattern id="dotw" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1.2" fill="rgba(79,209,255,1)" /></pattern></defs>
          <rect width="100%" height="100%" fill="url(#dotw)" />
        </svg>
      </div>
      {/* Blue glow */}
      <div className="absolute top-0 left-0 right-0 bottom-1/2 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(11,92,173,0.35) 0%, transparent 70%)' }} />
      {/* Top edge */}
      <div className="absolute top-0 left-8 right-8 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(79,209,255,0.35), transparent)' }} />

      <div className="relative z-10 p-8 flex flex-col h-full overflow-hidden">

        {/* Gradient image — fades into the card background */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1614850523011-8f49ffc73908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=80&w=1080"
            alt=""
            className="absolute bottom-0 left-0 w-full h-3/4 object-cover object-top"
            style={{ opacity: 0.22 }}
          />
          {/* top-to-bottom fade so image dissolves into card */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(to bottom, #040B18 0%, rgba(4,11,24,0.78) 38%, rgba(4,11,24,0.18) 100%)',
          }} />
          {/* side vignette to keep edges clean */}
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(ellipse 100% 100% at 50% 100%, transparent 40%, rgba(4,11,24,0.55) 100%)',
          }} />
        </div>

        <div className="relative mb-8" style={{ zIndex: 1 }}>
          <p className="text-[10px] font-bold uppercase tracking-[0.24em] mb-3"
            style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: 'rgba(79,209,255,0.65)' }}>
            Get in Touch
          </p>
          <h3 className="text-xl font-bold text-white mb-3 leading-tight"
            >
            {/* Let&apos;s start a conversation */}{contactData?.subcopy}
          </h3>
          <p className="text-sm leading-relaxed" style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: 'rgba(255,255,255,0.50)' }}>
            {contactData?.subDescription}
          </p>
        </div>
      <div className="relative space-y-5 flex-1" style={{ zIndex: 1 }}>
  {item?.map(({ icon, label, value, sub }, i) => {
    return (
      <motion.div
        key={label}
        className="flex items-start gap-4 group cursor-pointer"
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.15 + i * 0.09,
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ x: 4 }}
      >
        <motion.div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "rgba(11,92,173,0.25)",
            border: "1px solid rgba(79,209,255,0.18)",
          }}
          whileHover={{
            background: "rgba(11,92,173,0.45)",
            rotate: 6,
          }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 20,
          }}
        >
          <img
            src={icon}
            alt={label}
            className="w-4 h-4 object-contain"
          />
        </motion.div>

        <div>
          <div
            className="text-[10px] font-bold uppercase tracking-[0.16em] mb-0.5"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              color: "rgba(79,209,255,0.55)",
            }}
          >
            {label}
          </div>

          <div className="text-sm font-semibold text-white mb-0.5">
            {value}
          </div>

          <div
            className="text-xs"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              color: "rgba(255,255,255,0.42)",
            }}
          >
            {sub}
          </div>
        </div>
      </motion.div>
    );
  })}
</div>
      </div>
    </motion.div>
  );
}

export default ContactInfoCard