import React from "react";
import { motion } from 'motion/react';
import ContactInfoCard from "./ContactInfoCard";
import ContactForm from "./ContactForm";


const ContactSection = ({contactData})=>{
    return (
    <section className="relative overflow-hidden" style={{
      background: 'linear-gradient(160deg, #ffffff 0%, #EBF5FF 35%, #D6EAFF 65%, #BFDBFE 100%)',
      paddingTop: 80, paddingBottom: 120,
    }}>

      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none">
        
        <div style={{ position: 'absolute', bottom: -60, right: -80, width: 400, height: 400,
          background: 'radial-gradient(circle, rgba(47,128,237,0.06) 0%, transparent 65%)', filter: 'blur(50px)' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section header */}
        <motion.div className="text-center mb-14"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
          
          <h2 className="text-3xl lg:text-4xl font-bold" style={{  color: '#0D1B2A' }}>
            {/* Ready when you are. */}
            {contactData?.heading}
          </h2>
        </motion.div>

        {/* 3-column grid */}
        <div className="grid lg:grid-cols-[35%_65%] gap-6 items-start">
          <ContactInfoCard contactData={contactData} />
          <ContactForm />
          {/* <OfficeList /> */}
        </div>
      </div>
    </section>
  );
}
export default ContactSection;