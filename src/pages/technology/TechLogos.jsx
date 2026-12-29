import React, { useState } from "react";
import { motion } from "motion/react";

/* ──────────────────────────────────────────────────────────────────────────
   OFFICIAL TECHNOLOGY LOGO SUITE FOR OASYS TECH STACK
   • Crisp official vector brand marks across Frontend, Cloud, DevOps,
     Enterprise ERP, Data & AI ecosystems
   • Works both standalone (<TechLogo />) and inside 3D/card showcases
   ────────────────────────────────────────────────────────────────────────── */

export const TECH_THEMES = {
  react: {
    name: "React",
    version: "REACT 19",
    color: "#00d8ff",
    glow: "rgba(0, 216, 255, 0.55)",
    border: "rgba(0, 216, 255, 0.35)",
    bg: "radial-gradient(circle at center, rgba(0,216,255,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  nodejs: {
    name: "Node.js",
    version: "NODE 22 LTS",
    color: "#539e43",
    glow: "rgba(83, 158, 67, 0.55)",
    border: "rgba(83, 158, 67, 0.35)",
    bg: "radial-gradient(circle at center, rgba(83,158,67,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  python: {
    name: "Python",
    version: "PYTHON 3.12",
    color: "#3776ab",
    glow: "rgba(55, 118, 171, 0.55)",
    border: "rgba(255, 212, 56, 0.4)",
    bg: "radial-gradient(circle at center, rgba(55,118,171,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  java: {
    name: "Java",
    version: "JAVA 21 LTS",
    color: "#e76f00",
    glow: "rgba(231, 111, 0, 0.55)",
    border: "rgba(231, 111, 0, 0.35)",
    bg: "radial-gradient(circle at center, rgba(231,111,0,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  dotnet: {
    name: ".NET",
    version: ".NET 9",
    color: "#512bd4",
    glow: "rgba(81, 43, 212, 0.55)",
    border: "rgba(81, 43, 212, 0.4)",
    bg: "radial-gradient(circle at center, rgba(81,43,212,0.28) 0%, rgba(7,12,24,0.95) 75%)",
  },
  flutter: {
    name: "Flutter",
    version: "FLUTTER 3.24",
    color: "#02569b",
    glow: "rgba(2, 86, 155, 0.55)",
    border: "rgba(41, 182, 246, 0.4)",
    bg: "radial-gradient(circle at center, rgba(2,86,155,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  typescript: {
    name: "TypeScript",
    version: "TYPESCRIPT 5",
    color: "#3178c6",
    glow: "rgba(49, 120, 198, 0.55)",
    border: "rgba(49, 120, 198, 0.4)",
    bg: "radial-gradient(circle at center, rgba(49,120,198,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  aws: {
    name: "AWS",
    version: "AWS CLOUD",
    color: "#ff9900",
    glow: "rgba(255, 153, 0, 0.55)",
    border: "rgba(255, 153, 0, 0.4)",
    bg: "radial-gradient(circle at center, rgba(255,153,0,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  azure: {
    name: "Azure",
    version: "AZURE CLOUD",
    color: "#0089d6",
    glow: "rgba(0, 137, 214, 0.55)",
    border: "rgba(0, 137, 214, 0.4)",
    bg: "radial-gradient(circle at center, rgba(0,137,214,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  gcp: {
    name: "Google Cloud",
    version: "GOOGLE CLOUD",
    color: "#4285F4",
    glow: "rgba(66, 133, 244, 0.55)",
    border: "rgba(66, 133, 244, 0.4)",
    bg: "radial-gradient(circle at center, rgba(66,133,244,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  docker: {
    name: "Docker",
    version: "DOCKER ENGINE",
    color: "#2496ed",
    glow: "rgba(36, 150, 237, 0.55)",
    border: "rgba(36, 150, 237, 0.4)",
    bg: "radial-gradient(circle at center, rgba(36,150,237,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  kubernetes: {
    name: "Kubernetes",
    version: "K8S",
    color: "#326ce5",
    glow: "rgba(50, 108, 229, 0.55)",
    border: "rgba(50, 108, 229, 0.4)",
    bg: "radial-gradient(circle at center, rgba(50,108,229,0.28) 0%, rgba(7,12,24,0.95) 75%)",
  },
  terraform: {
    name: "Terraform",
    version: "TERRAFORM IAC",
    color: "#7B42BC",
    glow: "rgba(123, 66, 188, 0.55)",
    border: "rgba(123, 66, 188, 0.4)",
    bg: "radial-gradient(circle at center, rgba(123,66,188,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  sap: {
    name: "SAP",
    version: "SAP S/4HANA",
    color: "#008fd3",
    glow: "rgba(0, 143, 211, 0.55)",
    border: "rgba(0, 143, 211, 0.4)",
    bg: "radial-gradient(circle at center, rgba(0,143,211,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  oracle: {
    name: "Oracle",
    version: "ORACLE 23AI",
    color: "#f80000",
    glow: "rgba(248, 0, 0, 0.55)",
    border: "rgba(248, 0, 0, 0.4)",
    bg: "radial-gradient(circle at center, rgba(248,0,0,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  postgresql: {
    name: "PostgreSQL",
    version: "POSTGRESQL",
    color: "#336791",
    glow: "rgba(51, 103, 145, 0.55)",
    border: "rgba(51, 103, 145, 0.4)",
    bg: "radial-gradient(circle at center, rgba(51,103,145,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  snowflake: {
    name: "Snowflake",
    version: "SNOWFLAKE",
    color: "#29B5E8",
    glow: "rgba(41, 181, 232, 0.55)",
    border: "rgba(41, 181, 232, 0.4)",
    bg: "radial-gradient(circle at center, rgba(41,181,232,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  powerbi: {
    name: "Power BI",
    version: "POWER BI",
    color: "#F2C811",
    glow: "rgba(242, 200, 17, 0.55)",
    border: "rgba(242, 200, 17, 0.4)",
    bg: "radial-gradient(circle at center, rgba(242,200,17,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  tensorflow: {
    name: "TensorFlow",
    version: "TENSORFLOW",
    color: "#FF6F00",
    glow: "rgba(255, 111, 0, 0.55)",
    border: "rgba(255, 111, 0, 0.4)",
    bg: "radial-gradient(circle at center, rgba(255,111,0,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  pytorch: {
    name: "PyTorch",
    version: "PYTORCH",
    color: "#EE4C2C",
    glow: "rgba(238, 76, 44, 0.55)",
    border: "rgba(238, 76, 44, 0.4)",
    bg: "radial-gradient(circle at center, rgba(238,76,44,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  erp: {
    name: "Enterprise ERP",
    version: "ERP INTEGRATION",
    color: "#6366f1",
    glow: "rgba(99, 102, 241, 0.55)",
    border: "rgba(99, 102, 241, 0.4)",
    bg: "radial-gradient(circle at center, rgba(99,102,241,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  gis: {
    name: "Geospatial",
    version: "WEBGIS & LIDAR",
    color: "#059669",
    glow: "rgba(5, 150, 105, 0.55)",
    border: "rgba(5, 150, 105, 0.4)",
    bg: "radial-gradient(circle at center, rgba(5,150,105,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  cyber: {
    name: "Cyber Security",
    version: "ZERO TRUST SOC",
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.55)",
    border: "rgba(249, 115, 22, 0.4)",
    bg: "radial-gradient(circle at center, rgba(249,115,22,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
  iot: {
    name: "Internet of Things",
    version: "CONNECTED IOT",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.55)",
    border: "rgba(6, 182, 212, 0.4)",
    bg: "radial-gradient(circle at center, rgba(6,182,212,0.25) 0%, rgba(7,12,24,0.95) 75%)",
  },
};

export function resolveTechLogoId(nameOrId = "") {
  const key = String(nameOrId).trim().toLowerCase();
  if (key === "rx" || key.includes("react")) return "react";
  if (key === "node.js" || key === "nodejs" || key === "node") return "nodejs";
  if (key === "py" || key.includes("python")) return "python";
  if (key === "java") return "java";
  if (key === ".net" || key === "dotnet") return "dotnet";
  if (key.includes("flutter")) return "flutter";
  if (key === "ts" || key.includes("typescript")) return "typescript";
  if (key === "aws" || key.includes("amazon")) return "aws";
  if (key === "az" || key.includes("azure")) return "azure";
  if (key === "gcp" || key.includes("google cloud")) return "gcp";
  if (key === "dkr" || key.includes("docker")) return "docker";
  if (key === "k8s" || key.includes("kubernetes")) return "kubernetes";
  if (key === "tf" || key.includes("terraform")) return "terraform";
  if (key.includes("sap")) return "sap";
  if (key === "orc" || key.includes("oracle")) return "oracle";
  if (key === "pg" || key.includes("postgres")) return "postgresql";
  if (key === "snf" || key.includes("snowflake")) return "snowflake";
  if (key === "bi" || key.includes("power bi")) return "powerbi";
  if (key === "tfl" || key.includes("tensorflow")) return "tensorflow";
  if (key.includes("pytorch")) return "pytorch";
  if (key === "gis" || key.includes("geospatial")) return "gis";
  if (key === "sec" || key.includes("cyber")) return "cyber";
  if (key === "iot" || key.includes("internet of things")) return "iot";
  if (key.includes("erp")) return "erp";
  return key;
}

export function TechLogo({ id, size = 28, className = "" }) {
  const normalized = resolveTechLogoId(id);
  const style = { width: size, height: size, display: "inline-block", flexShrink: 0 };

  switch (normalized) {
    case "react":
      return (
        <svg style={style} className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
          <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1" fill="none">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      );

    case "nodejs":
      return (
        <svg style={style} className={className} viewBox="0 0 32 32">
          <path fill="#539E43" d="M16 2.2l11.9 6.9v13.8L16 29.8 4.1 22.9V9.1L16 2.2z" />
          <path fill="#FFFFFF" d="M16 8.3c-3.6 0-6 2-6 5.2 0 4.2 4.8 4.6 6.5 5.2 1.3.4 2 .8 2 1.5 0 .9-.8 1.4-2.1 1.4-1.6 0-2.8-.7-3.8-1.5l-1.4 1.8c1.3 1.2 3.1 2 5.2 2 3.8 0 6.2-2.1 6.2-5.4 0-4.3-4.8-4.8-6.6-5.3-1.2-.4-1.9-.7-1.9-1.4 0-.8.7-1.3 1.8-1.3 1.4 0 2.5.6 3.4 1.3l1.3-1.7C19.5 9 17.9 8.3 16 8.3z" />
        </svg>
      );

    case "python":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#3776AB" d="M63.5 8c-27.4 0-25.7 11.9-25.7 11.9l.03 12.3h26.3v3.7H27.5S8 33.7 8 61.2c0 27.4 17 26.5 17 26.5h10.2v-14.3s-.5-17 16.7-17h28.7s16.2.3 16.2-15.6V24.5S99.2 8 63.5 8zm-14.5 8.2c2.6 0 4.8 2.1 4.8 4.8s-2.1 4.8-4.8 4.8-4.8-2.1-4.8-4.8 2.1-4.8 4.8-4.8z" />
          <path fill="#FFD438" d="M64.5 120c27.4 0 25.7-11.9 25.7-11.9l-.03-12.3H63.9v-3.7h36.6s19.5 2.2 19.5-25.3c0-27.4-17-26.5-17-26.5h-10.2v14.3s.5 17-16.7 17H47.4s-16.2-.3-16.2 15.6v16.3s-2.4 16.5 33.3 16.5zm14.5-8.2c-2.6 0-4.8-2.1-4.8-4.8s2.1-4.8 4.8-4.8 4.8 2.1 4.8 4.8-2.1 4.8-4.8 4.8z" />
        </svg>
      );

    case "java":
      return (
        <svg style={style} className={className} viewBox="14 10 38 42">
          <path fill="#5382A1" d="M26 12c4 4-2 7 2 11 1-3 5-5 2-8-2-2-4-3-4-3zm10 2c-1 3 3 5 1 8 4-3 1-7-1-8z" />
          <path fill="#E76F00" d="M18 36c0 6 7 10 14 10s14-4 14-10c-3 1-7 2-14 2s-11-1-14-2zm28-4c-4 2-9 3-14 3s-10-1-14-3c-4 3-2 8 2 10 7 3 17 3 24 0 4-2 6-7 2-10z" />
          <path fill="#5382A1" d="M21 48c7 2 15 2 22 0-3 2-8 3-11 3s-8-1-11-3z" />
          <path fill="#E76F00" d="M46 32c5-1 8 1 7 4-1 4-6 5-7 5v-2c2 0 5-1 5-3 0-1-2-2-5-2v-2z" />
        </svg>
      );

    case "dotnet":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <rect x="6" y="20" width="116" height="88" rx="22" fill="#512BD4" />
          <text
            x="64"
            y="78"
            textAnchor="middle"
            fontFamily="Helvetica, Arial, sans-serif"
            fontWeight="700"
            fontSize="40"
            fill="#FFFFFF"
            letterSpacing="-1"
          >
            .NET
          </text>
        </svg>
      );

    case "flutter":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#47C5FB" d="M77.4 10L22 65.4 39.2 82.6 111.8 10z" />
          <path fill="#47C5FB" d="M77.4 61.2L47.8 90.8 65 108 111.8 61.2z" />
          <path fill="#00569E" d="M65 108l17.4 17.4h30.2L80.2 93z" />
          <path fill="#00B5F8" d="M47.8 90.8L65 73.6l17.2 17.2L65 108z" />
        </svg>
      );

    case "typescript":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <rect width="128" height="128" rx="14" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M23 59h42v10H49.5v42H38.5V69H23V59zm53.4 29.8c0-9.6 7-15.4 18.2-15.4 7.6 0 13.7 2.8 17.5 7.4l-6.8 6.4c-2.6-3-5.8-4.5-10-4.5-4.7 0-7.7 2-7.7 5.2 0 3.3 2.5 4.8 9.2 6.8 9.6 2.8 14.5 6.8 14.5 15.1 0 9.6-7.6 15.8-19.2 15.8-8.8 0-16.4-3.3-20.6-9l7-6.6c3.2 3.8 7.5 5.8 12.6 5.8 5.2 0 8.5-2.1 8.5-5.6 0-3.4-2.3-5.1-9.4-7.2-9.8-2.9-14-7.1-14-14.2z"
          />
        </svg>
      );

    case "aws":
      return (
        <svg style={style} className={className} viewBox="16 46 96 64">
          <path fill="#232F3E" d="M38 52h8l8 24h-7l-2-6h-8l-2 6h-6l9-24zm1 14h5l-2.5-9L39 66zm22-14h7l4 15 5-15h6l-8 24h-6l-4-14-4 14h-6l-8-24h6l5 15 4-15zm32 15c-3-.8-5-1.5-5-2.8 0-1.2 1.1-2 2.8-2 2 0 4.2.8 6 2l3-4.8c-2.4-1.6-5.4-2.6-9-2.6-5.4 0-9.2 3.2-9.2 7.8 0 4.2 3.4 5.8 7 6.8 3.4.8 5 1.6 5 3 0 1.4-1.4 2.2-3.4 2.2-2.6 0-5.4-1.2-7.4-2.8l-3.2 4.8c2.8 2.2 6.6 3.4 10.6 3.4 5.8 0 10-3.2 10-8.2-.2-4.4-3.6-6-7.2-6.8z" />
          <path fill="#FF9900" d="M99 92c-18 12-44 14-68 3-1-.5-2 .5-1 1.5 22 17 52 14 71-2.5 1-1 0-2.5-2-2z" />
          <path fill="#FF9900" d="M103 86c-.5-1.5-3.5-1-5-.5-1.5.5-3 1.5-3.5 2-.5.5 0 1 .5 1.2 1.5.5 5 1.2 6.5.5.5-.5 2-1.5 1.5-3.2z" />
        </svg>
      );

    case "azure":
      return (
        <svg style={style} className={className} viewBox="6 14 100 78">
          <path fill="#0089D6" d="M38 18L8 88h36l20-46z" />
          <path fill="#0078D4" d="M44 88h60L82 32 60 74z" />
          <path fill="#005BA1" d="M104 88l-22-48-18 34 24 14z" />
        </svg>
      );

    case "gcp":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#EA4335" d="M81.3 41.2A32 32 0 0 0 33.4 49l13 13a14 14 0 0 1 24.4-6l10.5-14.8z" />
          <path fill="#4285F4" d="M98 56H64v16h19.6a14 14 0 0 1-19.6 10.2l-13 13A32 32 0 0 0 100 64c0-2.7-.3-5.4-1-8H98z" />
          <path fill="#FBBC05" d="M33.4 49A32 32 0 0 0 51 95.2l13-13A14 14 0 0 1 46.4 62L33.4 49z" />
          <path fill="#34A853" d="M81.3 41.2L68.3 54.2A14 14 0 0 1 78 64h18a32 32 0 0 0-14.7-22.8z" />
        </svg>
      );

    case "docker":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#2496ED" d="M120 54c-2.8-.5-7.5-.2-10.2 1.6-1.5-5.2-6-9-11.8-9.2-.8 0-1.8.1-2.6.3-.5-7.8-6.8-14-14.8-14.4-1 .6-2.5 1.8-3.2 3-5.2 7-3.8 17.5 3.2 23.2-1.2.6-3 1.2-4.6 1.2H14c-4.2 0-7.8 3.5-7.8 7.8 0 14 5.8 26.5 16 35.2 11.2 9.6 26.2 15 42.8 15 32 0 58.5-19.2 62.5-47.5.5-3.8-.5-8.5-3.5-11.2-.6-.5-2.5-3.8-4-5z" />
          <g fill="#FFFFFF">
            <rect x="36" y="44" width="10" height="9" rx="1" />
            <rect x="49" y="44" width="10" height="9" rx="1" />
            <rect x="62" y="44" width="10" height="9" rx="1" />
            <rect x="36" y="32" width="10" height="9" rx="1" />
            <rect x="49" y="32" width="10" height="9" rx="1" />
            <rect x="62" y="32" width="10" height="9" rx="1" />
            <rect x="49" y="20" width="10" height="9" rx="1" />
          </g>
        </svg>
      );

    case "kubernetes":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#326CE5" d="M64 8l46.5 22.4 11.5 50.4-32.2 40.4H38.2L6 80.8 17.5 30.4 64 8z" />
          <circle cx="64" cy="66" r="14" fill="none" stroke="#FFFFFF" strokeWidth="6" />
          <circle cx="64" cy="66" r="5" fill="#FFFFFF" />
          <path stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="round" d="M64 28v24M64 80v18M32 48l20 11M76 73l20 11M32 84l20-11M76 59l20-11" />
        </svg>
      );

    case "terraform":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#7B42BC" d="M44.5 14L81 35v42L44.5 56V14z" />
          <path fill="#5C4EE5" d="M85.5 35L122 14v42L85.5 77V35z" />
          <path fill="#7B42BC" d="M44.5 63.5L81 84.5V126l-36.5-21V63.5z" />
          <path fill="#5C4EE5" d="M4 14l36.5 21v42L4 56V14z" />
        </svg>
      );

    case "sap":
      return (
        <svg style={style} className={className} viewBox="0 0 24 24" role="img" aria-label="SAP">
          <path fill="#0FAAFF" d="M0 6.064v11.872h12.13L24 6.064zm3.264 2.208h.005c.863.001 1.915.245 2.676.633l-.82 1.43c-.835-.404-1.255-.442-1.73-.467-.708-.038-1.064.215-1.069.488-.007.332.669.633 1.305.838.964.306 2.19.715 2.377 1.9L7.77 8.437h2.046l2.064 5.576-.007-5.575h2.37c2.257 0 3.318.764 3.318 2.519 0 1.575-1.09 2.514-2.936 2.514h-.763l-.01 2.094-3.588-.003-.25-.908c-.37.122-.787.189-1.23.189-.456 0-.885-.071-1.263-.2l-.358.919-2 .006.09-.462c-.029.025-.057.05-.087.074-.535.43-1.208.629-2.037.644l-.213.002a5.075 5.075 0 0 1-2.581-.675l.73-1.448c.79.467 1.286.572 1.956.558.347-.007.598-.07.761-.239a.557.557 0 0 0 .156-.369c.007-.376-.53-.553-1.185-.756-.531-.164-1.135-.389-1.606-.735-.559-.41-.825-.924-.812-1.65a1.99 1.99 0 0 1 .566-1.377c.519-.537 1.357-.863 2.363-.863zm10.597 1.67v1.904h.521c.694 0 1.247-.23 1.248-.964 0-.709-.554-.94-1.248-.94zm-5.087.767l-.748 2.362c.223.085.481.133.757.133.268 0 .52-.047.742-.126l-.736-2.37z" />
        </svg>
      );

    case "oracle":
      return (
        <svg style={style} className={className} viewBox="0 0 24 24" role="img" aria-label="Oracle">
          <path fill="#F80000" d="M16.412 4.412h-8.82a7.588 7.588 0 0 0-.008 15.176h8.828a7.588 7.588 0 0 0 0-15.176zm-.193 12.502H7.786a4.915 4.915 0 0 1 0-9.828h8.433a4.914 4.914 0 1 1 0 9.828z" />
        </svg>
      );

    case "postgresql":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <circle cx="64" cy="64" r="56" fill="#336791" />
          <path
            fill="#FFFFFF"
            d="M84 34c-7-4-15-4-20 0-5-4-13-4-20 0-10 6-12 20-8 34 3 10 8 18 14 20 3 1 5-1 5-4v-8c3 1 6 1 9 1s6 0 9-1v13c0 7 5 12 11 12 4 0 7-2 8-5l-4-3c-1 2-2 3-4 3-3 0-4-2-4-7V76c6-4 11-12 13-22 3-11 0-16-9-20z"
          />
          <circle cx="52" cy="52" r="3.5" fill="#336791" />
          <circle cx="76" cy="52" r="3.5" fill="#336791" />
        </svg>
      );

    case "snowflake":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <g stroke="#29B5E8" strokeWidth="8" strokeLinecap="round" fill="none">
            <line x1="64" y1="12" x2="64" y2="116" />
            <line x1="19" y1="38" x2="109" y2="90" />
            <line x1="109" y1="38" x2="19" y2="90" />
            <path d="M50 24l14 14 14-14M50 104l14-14 14 14" />
            <path d="M24 54l16-6-6-16M104 74l-16 6 6 16" />
            <path d="M104 54l-16-6 6-16M24 74l16 6-6 16" />
          </g>
          <polygon points="64,49 77,56.5 77,71.5 64,79 51,71.5 51,56.5" fill="#29B5E8" />
        </svg>
      );

    case "powerbi":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <rect x="74" y="14" width="28" height="100" rx="6" fill="#E6AD10" />
          <rect x="49" y="42" width="28" height="72" rx="6" fill="#F2C811" />
          <rect x="24" y="68" width="28" height="46" rx="6" fill="#F9E589" />
        </svg>
      );

    case "tensorflow":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path fill="#FF6F00" d="M62 12L14 39v24l30-17v68l18 10V12z" />
          <path fill="#FFA800" d="M66 12v112l18-10V78l16 9V67l-16-9V45l30 17V39L66 12z" />
        </svg>
      );

    case "pytorch":
      return (
        <svg style={style} className={className} viewBox="0 0 128 128">
          <path
            fill="#EE4C2C"
            d="M89.6 38.4L79.5 48.5a26 26 0 1 1-36.8 0L64 27.2V12L32.6 43.4a40 40 0 1 0 57-5z"
          />
          <circle cx="77" cy="29" r="6" fill="#EE4C2C" />
        </svg>
      );

    case "erp":
      return (
        <svg style={style} className={className} viewBox="0 0 32 32">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#4f46e5" />
          <path fill="#ffffff" d="M8 9h16v3H8zm0 5h11v3H8zm0 5h16v3H8z" />
          <circle cx="23" cy="16" r="2.5" fill="#38bdf8" />
        </svg>
      );

    case "gis":
      return (
        <svg style={style} className={className} viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="13" fill="#059669" />
          <ellipse cx="16" cy="16" rx="6" ry="13" fill="none" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="3" y1="16" x2="29" y2="16" stroke="#ffffff" strokeWidth="1.5" />
          <line x1="6" y1="9" x2="26" y2="9" stroke="#ffffff" strokeWidth="1.2" />
          <line x1="6" y1="23" x2="26" y2="23" stroke="#ffffff" strokeWidth="1.2" />
          <circle cx="21" cy="11" r="2.5" fill="#facc15" stroke="#059669" strokeWidth="0.8" />
        </svg>
      );

    case "cyber":
      return (
        <svg style={style} className={className} viewBox="0 0 32 32">
          <path fill="#f97316" d="M16 3l11 4v8c0 7.5-4.8 13.2-11 15-6.2-1.8-11-7.5-11-15V7l11-4z" />
          <path fill="#ffffff" d="M16 11c-2 0-3.5 1.5-3.5 3.5V16h-1v6h9v-6h-1v-1.5c0-2-1.5-3.5-3.5-3.5zm1.5 5h-3v-1.5c0-1 .7-1.8 1.5-1.8s1.5.8 1.5 1.8V16z" />
        </svg>
      );

    case "iot":
      return (
        <svg style={style} className={className} viewBox="0 0 32 32">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#06b6d4" />
          <circle cx="16" cy="16" r="4" fill="#ffffff" />
          <circle cx="8" cy="8" r="2.5" fill="#ffffff" opacity="0.9" />
          <circle cx="24" cy="8" r="2.5" fill="#ffffff" opacity="0.9" />
          <circle cx="8" cy="24" r="2.5" fill="#ffffff" opacity="0.9" />
          <circle cx="24" cy="24" r="2.5" fill="#ffffff" opacity="0.9" />
          <path stroke="#ffffff" strokeWidth="1.2" strokeDasharray="2 2" d="M8 8l8 8 8-8M8 24l8-8 8 8" />
        </svg>
      );

    default:
      return (
        <div
          style={{
            ...style,
            borderRadius: "50%",
            background: "#0085B8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: 11,
            fontWeight: "bold",
          }}
        >
          {String(id).slice(0, 2).toUpperCase()}
        </div>
      );
  }
}

export function Tech3DCardVisual({ id, size = "full", hovered = false }) {
  const normalized = resolveTechLogoId(id);
  const theme = TECH_THEMES[normalized] || {
    name: id,
    version: id.toUpperCase(),
    color: "#1657ff",
    glow: "rgba(22,87,255,0.5)",
    border: "rgba(22,87,255,0.3)",
    bg: "radial-gradient(circle at center, rgba(22,87,255,0.2) 0%, rgba(7,12,24,0.95) 75%)",
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        position: "relative",
        background: theme.bg,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderTopLeftRadius: "inherit",
        borderTopRightRadius: "inherit",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: "130%",
          height: "130%",
          background: `radial-gradient(circle at 50% 50%, ${theme.glow} 0%, transparent 65%)`,
          filter: "blur(28px)",
          opacity: hovered ? 0.95 : 0.65,
          transition: "opacity 0.3s ease",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          pointerEvents: "none",
        }}
      />

      <motion.div
        animate={{
          scale: hovered ? 1.15 : 1,
          y: hovered ? -6 : 0,
        }}
        transition={{
          scale: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
          y: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
        }}
        style={{
          position: "relative",
          zIndex: 10,
          filter: `drop-shadow(0 14px 24px ${theme.glow}) drop-shadow(0 2px 6px rgba(0,0,0,0.8))`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <TechLogo id={normalized} size={size === "large" ? 96 : 74} />
      </motion.div>
    </div>
  );
}

export function Independent3DLogo({
  id,
  size = 88,
  label,
  onClick,
  index = 0,
  themeMode = "light",
  isSelected = false,
}) {
  const [hovered, setHovered] = useState(false);
  const isLight = themeMode === "light";
  const normalized = resolveTechLogoId(id);

  const theme = TECH_THEMES[normalized] || {
    name: id,
    version: id.toUpperCase(),
    color: "#0088c8",
    glow: "rgba(0, 136, 200, 0.45)",
    border: "rgba(0, 136, 200, 0.35)",
  };

  const floatDuration = 5.5 + (index % 4) * 0.8;
  const floatDelay = (index % 5) * 0.35;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px",
        position: "relative",
        userSelect: "none",
        background: "transparent",
        backgroundColor: "transparent",
        border: "none",
        boxShadow: "none",
        outline: "none",
      }}
    >
      <motion.div
        animate={{
          scale: isSelected ? 1.2 : [0.98, 1.03, 0.98],
          y: isSelected ? -10 : [-4, 4, -4],
        }}
        transition={{
          duration: isSelected ? 0.22 : 6.5 + (index % 4) * 0.9,
          repeat: isSelected ? 0 : Infinity,
          ease: "easeInOut",
          delay: isSelected ? 0 : floatDelay,
        }}
        style={{
          position: "relative",
          width: size * 1.4,
          height: size * 1.4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "transparent",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: hovered ? size * 2.4 : size * 1.9,
            height: hovered ? size * 2.4 : size * 1.9,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${theme.glow} 0%, rgba(255,255,255,0) 72%)`,
            opacity: isSelected ? 0.95 : hovered ? 0.9 : 0.65,
            transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            pointerEvents: "none",
            zIndex: 1,
          }}
        />

        <div
          style={{
            position: "relative",
            zIndex: 10,
            filter: hovered
              ? `drop-shadow(0 14px 24px ${theme.glow}) drop-shadow(0 4px 8px rgba(15,23,42,0.18))`
              : `drop-shadow(0 8px 16px ${theme.glow}) drop-shadow(0 2px 5px rgba(15,23,42,0.12))`,
            transition: "filter 0.25s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <TechLogo id={normalized} size={size} />
        </div>
      </motion.div>

      <motion.div
        animate={{
          scale: isSelected ? 1.3 : hovered ? 1.28 : [1, 0.78, 1],
          opacity: isSelected ? 0.6 : hovered ? 0.55 : [0.3, 0.15, 0.3],
        }}
        transition={{
          duration: isSelected || hovered ? 0.22 : floatDuration,
          repeat: isSelected || hovered ? 0 : Infinity,
          ease: "easeInOut",
          delay: isSelected || hovered ? 0 : floatDelay,
        }}
        style={{
          width: size * 0.85,
          height: 10,
          borderRadius: "50%",
          background: isLight
            ? "radial-gradient(ellipse, rgba(15,23,42,0.2) 0%, rgba(15,23,42,0.04) 50%, transparent 80%)"
            : `radial-gradient(ellipse, ${theme.glow} 0%, rgba(0,0,0,0.85) 50%, transparent 80%)`,
          marginTop: 6,
          marginBottom: 6,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          textAlign: "center",
          marginTop: 4,
          userSelect: "none",
          pointerEvents: "none",
          background: "transparent",
        }}
      >
        <span
          style={{
            fontSize: isSelected ? "1.15rem" : hovered ? "1.04rem" : "0.98rem",
            fontWeight: 700,
            color: isLight ? (hovered ? "#0088c8" : "#0f172a") : "#ffffff",
            letterSpacing: "-0.015em",
            display: "inline-block",
            transition: "all 0.22s ease",
            transform: hovered ? "translateY(-3px)" : "translateY(0)",
            textShadow: hovered ? `0 0 16px ${theme.glow}` : "none",
            WebkitFontSmoothing: "antialiased",
            MozOsxFontSmoothing: "grayscale",
            textRendering: "optimizeLegibility",
          }}
        >
          {label || theme.name}
        </span>
      </div>
    </div>
  );
}
