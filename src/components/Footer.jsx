import { ArrowRight, Award, Globe, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { useSelector } from "react-redux";
import { getMenuItemsByLocation, resolveMenuItemUrl } from "../utils/menuUtils";
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import BookStrategyCall from '../form/BookStrategyCall';
import FooterCoastal from './FooterCoastal';

function MetalCard({ children, className = '', style = {} }) {
  return (
    <div
      className={className}
      style={{
        background: 'linear-gradient(135deg, rgba(20,60,130,0.18) 0%, rgba(8,25,70,0.55) 50%, rgba(14,45,110,0.20) 100%)',
        border: '1px solid transparent',
        backgroundClip: 'padding-box',
        boxShadow: `
          0 0 0 1px rgba(56,152,255,0.22),
          inset 0 1px 0 rgba(186,230,253,0.10),
          0 8px 32px rgba(0,0,0,0.45),
          0 2px 8px rgba(11,92,173,0.18)
        `,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// const defaultOffices = [
//   { city: "Dubai", address: "Fortune Tower, JLT" },
//   { city: "Riyadh", address: "King Fahad Road" },
//   { city: "Doha", address: "West Bay District" },
// ];

// const defaultSocials = [
//   { platform: "LinkedIn", icon: "fa-brands fa-linkedin-in", url: "#" },
//   { platform: "Twitter", icon: "fa-brands fa-twitter", url: "#" },
//   { platform: "Email", icon: "fa-regular fa-envelope", url: "mailto:hello@oasystech.ae" },
// ];

// const defaultCertifications = [
//   { label: "SAP Partner", active: true, logo: "/logos/sap.svg" },
//   { label: "CMMI Level 3", active: false, logo: "/logos/cmmi.svg" },
//   { label: "ISO 27001", active: false, logo: "/logos/iso27001.svg" },
//   { label: "ISO 9001", active: false, logo: "/logos/iso9001.svg" },
//   { label: "NASSCOM", active: false, logo: "/logos/nasscom.svg" },
//   { label: "AWS Partner", active: true, logo: "/logos/aws.svg" },

// ];


/* ─── Footer Component ──────────────────────────────────────────────────── */
export default function Footer() {
  const { pathname } = useLocation();
  const [openStrategyForm, setOpenStrategyForm] = useState(false)
  const handleOpenStrategyForm=()=>{
    setOpenStrategyForm(!openStrategyForm)
  }
  const footerContentData = useSelector((state)=>state?.website?.footerContentState?.data?.settings)

  const footerSettingsDetails = footerContentData?.reduce((acc, item) => {
    acc[item.settingKey] = item.settingValue;
    return acc;
  }, {});
  const companyName = JSON.parse(footerSettingsDetails?.footer_company_name || "[]");
  const companyDesc = JSON.parse(footerSettingsDetails?.footer_company_desc || "[]");
  const officesList = footerSettingsDetails?.footer_offices
  ? JSON.parse(footerSettingsDetails?.footer_offices)
  : [];

const certsList = footerSettingsDetails?.footer_certifications
  ? JSON.parse(footerSettingsDetails?.footer_certifications)
  : [];

const socialsList = footerSettingsDetails?.footer_socials
  ? JSON.parse(footerSettingsDetails?.footer_socials)
  : [];
  const contactEmail = JSON.parse(footerSettingsDetails?.footer_email || "[]") ;
  const contactPhone = JSON.parse(footerSettingsDetails?.footer_phone || "[]") ;
  const ctaText = footerSettingsDetails?.footer_cta_text?  JSON.parse(footerSettingsDetails?.footer_cta_text)?.[0]?.name
  : "";;
  const ctaUrl = footerSettingsDetails?.footer_cta_url;
  // const copyrightText = footerSettingsDetails?.footer_copyright_text;
   const copyrightText = footerSettingsDetails?.footer_copyright_text
  ? JSON.parse(footerSettingsDetails?.footer_copyright_text)?.[0]?.name
  : "";
  const privacyUrl = footerSettingsDetails?.footer_privacy_url;
  const termsUrl = footerSettingsDetails?.footer_terms_url;
  const cookieUrl = footerSettingsDetails?.footer_cookie_url;

  const footerData = useSelector((state)=>state?.website?.footerState?.data)
  
  const menuData = {};

  if (footerData?.items && footerData.items.length > 0) {
    footerData.items.forEach((item) => {
      const sectionLower = (item.menuTitle || "").toLowerCase();
      const isProductSection = sectionLower.includes("product");
      const isResourceSection = sectionLower.includes("resource");
      if (isProductSection) {
        menuData[item.menuTitle] = [
          { title: "People O", url: "/products/people-o" },
          { title: "Dravya O", url: "/products/dravya-o" },
          { title: "Sales O", url: "/products/sales-o" },
          { title: "INO-O", url: "/products/ino-o" },
          { title: "Task-O", url: "/products/task-o" },
          { title: "MeetaTime", url: "/products/meetatime" },
          { title: "VIMS-O", url: "/products/vims-o" },
        ];
        return;
      }
      menuData[item.menuTitle] = item.children
        .filter((child) => {
          const t = (child.menuTitle || "").toLowerCase();
          if (isResourceSection && (t.includes("career") || t.includes("job"))) {
            return false;
          }
          return true;
        })
        .map((child) => {
          const t = (child.menuTitle || "").toLowerCase();
          let targetUrl = resolveMenuItemUrl(child);
          if (t.includes("people-o") || t.includes("people o") || t.includes("hrms")) {
            targetUrl = "/products/people-o";
          }
          return {
            title: child.menuTitle,
            url: targetUrl,
          };
        });
    });
  } else {
    // Standard Enterprise Fallback Links
    menuData["Services"] = [
      { title: "ERP Solutions", url: "/services/erp-solutions" },
      { title: "SAP Consulting", url: "/services/sap-solutions" },
      { title: "E-Governance", url: "/e-governance" },
      { title: "Artificial Intelligence", url: "/services/artificial-intelligence" },
      { title: "Cloud Infrastructure", url: "/services/it-infrastructure" },
    ];
    menuData["Products"] = [
      { title: "People O", url: "/products/people-o" },
      { title: "Dravya O", url: "/products/dravya-o" },
      { title: "Sales O", url: "/products/sales-o" },
      { title: "INO-O", url: "/products/ino-o" },
      { title: "Task-O", url: "/products/task-o" },
      { title: "MeetaTime", url: "/products/meetatime" },
      { title: "VIMS-O", url: "/products/vims-o" },
    ];
    menuData["Company"] = [
      { title: "About Overview", url: "/about" },
      { title: "Leadership & Management", url: "/leadership-management" },
      { title: "Technology Stack", url: "/technology" },
      { title: "Awards & Recognition", url: "/awards-recognition" },
      { title: "Contact Us", url: "/contact" },
      { title: "Careers", url: "/contact/careers" },
    ];
  }

  // Mount the new Cinematic Coastal Footer on the Home page first for preview
  if (pathname === "/") {
    return (
      <FooterCoastal
        companyDesc={companyDesc?.[0]?.name}
        certsList={certsList}
        socialsList={socialsList}
        contactEmail={contactEmail?.[0]?.name}
        contactPhone={contactPhone?.[0]?.name}
        ctaText={ctaText}
        copyrightText={copyrightText}
        privacyUrl={privacyUrl}
        termsUrl={termsUrl}
      />
    );
  }

  return (
    <footer className="relative overflow-hidden" style={{ backgroundColor: "#0F2A45" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0,
        background: 'linear-gradient(175deg, #0F2A45 0%, #0a1c2e 60%, #061320 100%)',
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0,
        background: `
          radial-gradient(ellipse 110% 65% at 50% -5%,  #0D3068 0%, #081C48 30%, transparent 65%),
          radial-gradient(ellipse 55%  80% at 8%  40%,  rgba(11,68,160,0.28) 0%, transparent 60%),
          radial-gradient(ellipse 55%  80% at 92% 40%,  rgba(8,50,130,0.22)  0%, transparent 60%),
          radial-gradient(ellipse 70%  40% at 50% 100%, rgba(6,24,72,0.50)   0%, transparent 70%)
        `,
      }} />
 
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0,
        background: `
          linear-gradient(118deg,
            transparent          0%,
            transparent         28%,
            rgba(30,100,220,0.05) 35%,
            rgba(120,195,255,0.09) 42%,
            rgba(186,230,253,0.13) 46%,
            rgba(120,195,255,0.09) 50%,
            rgba(30,100,220,0.04) 57%,
            transparent         64%,
            transparent        100%)
        `,
      }} />

      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0,
        background: `
          linear-gradient(125deg,
            transparent          0%,
            transparent         55%,
            rgba(20,80,180,0.04)  61%,
            rgba(79,209,255,0.07) 66%,
            rgba(20,80,180,0.04)  71%,
            transparent         77%,
            transparent        100%)
        `,
      }} />
 
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ zIndex: 1, height: 1,
        background: 'linear-gradient(90deg, transparent 0%, rgba(56,152,255,0.5) 20%, rgba(186,230,253,0.85) 50%, rgba(56,152,255,0.5) 80%, transparent 100%)',
        filter: 'blur(0.3px)',
      }} />
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ zIndex: 0, height: 60,
        background: 'linear-gradient(180deg, rgba(14,70,180,0.22) 0%, transparent 100%)',
      }} />

      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0, opacity: 0.22,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.90' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
      }} />
      <div className="relative" style={{ zIndex: 2 }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-10 pb-4">
 
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-10">

            <div className="col-span-2">

              <div className="items-center gap-3 mb-5">
                {/* <div className="relative w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: 'linear-gradient(140deg, #0B4A9E 0%, #1A7FD4 60%, #4FD1FF 100%)',
                    boxShadow: '0 4px 20px rgba(11,92,173,0.55), inset 0 1px 0 rgba(186,230,253,0.30)',
                  }}>
                  <svg viewBox="0 0 20 20" className="w-5 h-5">
                    <polygon points="10,2 18,7 18,13 10,18 2,13 2,7" fill="none" stroke="white" strokeWidth="1.6" strokeLinejoin="round" />
                    <circle cx="10" cy="10" r="2.2" fill="white" />
                  </svg>

                  <div className="absolute inset-0 rounded-xl" style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 60%)',
                  }} />
                </div> */}
               
                {companyName?.[0]?.logo && (
                  <div>
                    <img src={companyName?.[0]?.logo} alt="comp logo" />
                  </div>
                )}
                
                {/* {companyName?.[0]?.name && (
                  <div className="text-base font-bold text-white tracking-tight" style={{ lineHeight: 1.1 }}>{companyName?.[0]?.name}</div>
                )} */}

              </div>
 
              <p className="text-sm leading-relaxed mb-3" style={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.75 }}>
                {companyDesc?.[0]?.name}
              </p>

 
              {/* Offices */}
              {/* <div className="space-y-2 mb-5">
                {officesList.map((office) => (
                  <div key={office.city} className="flex items-center gap-2.5">
                    <Globe className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#4FD1FF' }} />
                    <span className="text-sm font-semibold text-white">{office.city}</span>
                    <span className="text-xs" style={{ color: 'rgba(255,255,255,0.62)' }}>— {office.address}</span>
                  </div>
                ))}
              </div> */}
 
              {/* Socials */}
             
              <div className="flex gap-2">
                {socialsList.map((social, idx) => {
                  const socialUrl = social.url && social.url !== "#" ? social.url : "/contact";
                  return (
                  <motion.a
                    key={idx}
                    href={socialUrl}
                    target={socialUrl.startsWith("http") ? "_blank" : undefined}
                    rel={socialUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="w-9 h-9 rounded-xl flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(14,55,130,0.40) 0%, rgba(6,22,60,0.60) 100%)',
                      boxShadow: '0 0 0 1px rgba(56,152,255,0.20), inset 0 1px 0 rgba(186,230,253,0.08)',
                    }}
                    whileHover={{
                      scale: 1.12,
                      boxShadow: '0 0 0 1px rgba(79,209,255,0.50), 0 4px 16px rgba(11,92,173,0.45), inset 0 1px 0 rgba(186,230,253,0.15)',
                    }}
                    whileTap={{ scale: 0.93 }}
                    aria-label={social.platform}
                  >
                    {/*<i className={`${social.icon} text-white text-sm`}></i>*/}
                    
                      <img src={social.logo} alt={social.name} /> 
                  </motion.a>
                  );
                })}
              </div>
            </div>
            {Object.entries(menuData).map(([section, links]) => (
              <div key={section}>
                <h4 className="fs-6 font-bold uppercase tracking-[0.18em] mb-4"
                  style={{ color: '#4FD1FF' }}>
                  {section}
                </h4>
                <ul className="space-y-2 px-0">
                  {links.map((link) => {
                      return (
                        <li key={link.url}>
                          <motion.a href={link.url} className="text-[13px] transition-colors"
                            style={{ color: 'rgba(255,255,255,0.72)', display: 'block', textDecoration:"none" }}
                             whileHover={{ color: '#ffffff', x: 4 }}
                          >
                            {link.title}
                          </motion.a>
                        </li>
                      );
                    })}
                </ul>
              </div>
            ))}
          </div>
 
          {/* ── Chrome divider ── */}
          <div className="relative mb-8" style={{ height: 1 }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(56,152,255,0.25) 15%, rgba(186,230,253,0.55) 50%, rgba(56,152,255,0.25) 85%, transparent 100%)',
            }} />
            {/* Glow below the line */}
            <div style={{
              position: 'absolute', top: 0, left: '20%', right: '20%', height: 8,
              background: 'linear-gradient(180deg, rgba(79,209,255,0.12) 0%, transparent 100%)',
              filter: 'blur(3px)',
            }} />
          </div>
 
          {/* ── Certifications ── */}
          <MetalCard className="rounded-2xl p-5 mb-8 relative ">
            {/* Inner top shine */}
            <div className="absolute top-0 left-6 right-6 pointer-events-none" style={{ height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(186,230,253,0.28), transparent)',
            }} />
            {/* Background shimmer */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{
              background: 'linear-gradient(135deg, rgba(11,92,173,0.06) 0%, transparent 50%, rgba(11,92,173,0.04) 100%)',
            }} />
            <div className="relative">
              
           <div className="cert-pills">
            
          
             {certsList.map((cert, idx) => (
                  <span
                   className={`cert-pill${cert.active ? " active" : ""}`}
                   key={cert.name}
                 >

                 {cert.active && <span className="dot"></span>}
                 {cert.name}
                   <span className="cert-tooltip">
                   <img
                     src={cert.logo}
                     alt={cert.name}
                     className="cert-tooltip-logo"
                   />
                   <span className="cert-tooltip-label">{cert.name}</span>
                 </span>

               </span>
             ))}
           </div>   
            </div>
          </MetalCard>
 
          {/* ── Contact strip ── */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(11,76,158,0.45) 0%, rgba(6,24,72,0.60) 100%)',
                  boxShadow: '0 0 0 1px rgba(56,152,255,0.22), inset 0 1px 0 rgba(186,230,253,0.10)',
                }}>
                <i className="fa-regular fa-envelope text-sm" style={{ color: '#4FD1FF' }}></i>
              </div>
              <a href={`mailto:${contactEmail?.[0]?.name}`} style={{textDecoration:"none"}}>
              <span className="text-sm font-medium text-white">{contactEmail?.[0]?.name }</span>
              </a>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'linear-gradient(135deg, rgba(11,76,158,0.45) 0%, rgba(6,24,72,0.60) 100%)',
                  boxShadow: '0 0 0 1px rgba(56,152,255,0.22), inset 0 1px 0 rgba(186,230,253,0.10)',
                }}>
                <i className="fa-solid fa-phone text-sm" style={{ color: '#4FD1FF' }}></i>
              </div>
              {/* <span className="text-sm font-medium text-white">{contactPhone?.[0]?.name}</span> */}
              <a href={`tel:${contactPhone?.[0]?.name}`} style={{textDecoration:"none"}}>
                <span className="text-sm font-medium text-white">
                  {contactPhone?.[0]?.name}
                </span>
              </a>
            </div>
            <div className="sm:ml-auto" onClick={handleOpenStrategyForm}>
              <motion.a
                // href={ctaUrl}
                className="oasys-cta oasys-cta--primary relative overflow-hidden"
                style={{
                  textDecoration:"none",
                  cursor:"pointer"
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                {/* Button inner shine */}
                <span className="absolute inset-0 rounded-full pointer-events-none" style={{
                  background: 'linear-gradient(180deg, rgba(255,255,255,0.14) 0%, transparent 55%)',
                }} />
                <span className="relative">{ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5 relative" />
              </motion.a>
            </div>
          </div>
 
          {/* ── Final chrome divider ── */}
          <div className="relative mb-5" style={{ height: 1 }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(90deg, transparent 0%, rgba(56,152,255,0.18) 30%, rgba(186,230,253,0.30) 50%, rgba(56,152,255,0.18) 70%, transparent 100%)',
            }} />
          </div>
      
          {/* ── Bottom bar ── */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>
                {copyrightText}
              </p>
            </div>
            <div className="flex gap-5">
              <motion.a href={privacyUrl || "/contact"} className="text-[11px]"
                style={{ color: 'rgba(255,255,255,0.52)', textDecoration:"none" }}
                whileHover={{ color: '#ffffff' }}>
                Privacy Policy
              </motion.a>
              <motion.a href={termsUrl || "/contact"} className="text-[11px]"
                style={{ color: 'rgba(255,255,255,0.52)', textDecoration:"none" }}
                whileHover={{ color: '#ffffff' }}>
                Terms of Service
              </motion.a>
              {/* <motion.a href={cookieUrl} className="text-[11px]"
                style={{ color: 'rgba(255,255,255,0.52)', textDecoration:"none" }}
                whileHover={{ color: '#ffffff' }}>
                Cookie Policy
              </motion.a> */}
            </div>
          </div>
 
        </div>
      </div>
      {openStrategyForm && (
        <BookStrategyCall 
          open={openStrategyForm}
          onClose={handleOpenStrategyForm}
        />
      )}
    </footer>
  );
}
 
 