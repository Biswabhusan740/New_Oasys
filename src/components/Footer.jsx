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

  // Cinematic Coastal Footer on every page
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
 
 