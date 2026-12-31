import { useState } from "react";
import EgovIcon from "../EgovIcon";
import "../egov.css";
import { getSection } from "@/services/content/pageContent";
import page_e_governance from "@/content/pages/services/e-governance.json";

const form = getSection(page_e_governance, "e-governance-brochure-form");
const nameField = form.fields.find((f) => f.id === "name");
const emailField = form.fields.find((f) => f.id === "email");

/* ─── Ambient Falling Comets & Asterisk Stars Background ─────────── */
function CometBackground() {
  /* Elegant, spaced micro-comets with generous delays between passes (no constant barrage) */
  const comets = [
    { id: 1, top: "-25px", left: "86%", delay: 0.0, tailLength: 20, scale: 1.0 },
    { id: 2, top: "35px", left: "96%", delay: 9.0, tailLength: 17, scale: 0.9 },
    { id: 3, top: "-45px", left: "72%", delay: 17.5, tailLength: 22, scale: 1.05 },
    { id: 4, top: "75px", left: "90%", delay: 19.0, tailLength: 18, scale: 0.95 },
  ];

  const stars = [
    { top: "14%", left: "10%", size: 1.8, delay: 0 },
    { top: "26%", left: "88%", size: 2.2, delay: 1.2 },
    { top: "74%", left: "8%", size: 1.6, delay: 2.4 },
    { top: "82%", left: "90%", size: 2.0, delay: 0.8 },
    { top: "42%", left: "5%", size: 1.5, delay: 1.7 },
    { top: "62%", left: "93%", size: 1.8, delay: 3.0 },
    { top: "18%", left: "45%", size: 1.6, delay: 2.1 },
    { top: "85%", left: "40%", size: 1.5, delay: 0.5 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {/* Soft brand glow blooms */}
      <div
        style={{
          position: "absolute",
          top: "-15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "650px",
          height: "350px",
          background: "radial-gradient(circle, rgba(22,87,255,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Gentle twinkling background stars */}
      {stars.map((s, idx) => (
        <span
          key={idx}
          className="comet-twinkle-star"
          style={{
            position: "absolute",
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#4fd1ff",
            boxShadow: "0 0 5px #4fd1ff, 0 0 10px rgba(79,209,255,0.3)",
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {/* Elegant, serene falling micro-comets with delicate lines & glowing asterisks */}
      {comets.map((c) => (
        <div
          key={c.id}
          className="comet-streak"
          style={{
            position: "absolute",
            top: c.top,
            left: c.left,
            animationDuration: "26s",
            animationDelay: `${c.delay}s`,
            display: "flex",
            alignItems: "center",
          }}
        >
          {/* Micro fading tail streak (70% smaller, delicate line) */}
          <div
            style={{
              width: `${c.tailLength}px`,
              height: "1.5px",
              background:
                "linear-gradient(to left, #ffffff 0%, rgba(79,209,255,0.85) 35%, rgba(22,87,255,0.3) 70%, transparent 100%)",
              borderRadius: "999px",
              boxShadow: "0 0 4px rgba(79,209,255,0.45)",
              transform: `scaleY(${c.scale})`,
            }}
          />

          {/* Delicate Luminous Asterisk / 4-Point Star Core */}
          <div
            style={{
              position: "relative",
              width: "8px",
              height: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginLeft: "-1.5px",
              filter: "drop-shadow(0 0 3px #4fd1ff) drop-shadow(0 0 8px #1657ff)",
              transform: `scale(${c.scale})`,
            }}
          >
            {/* Center glow nucleus */}
            <span
              style={{
                position: "absolute",
                width: "2.5px",
                height: "2.5px",
                borderRadius: "50%",
                background: "#ffffff",
                boxShadow: "0 0 4px #ffffff",
              }}
            />
            {/* 4-point asterisk star spark */}
            <svg
              width="8"
              height="8"
              viewBox="0 0 24 24"
              fill="none"
              style={{ display: "block" }}
            >
              <path
                d="M12 0L14 9.5L24 12L14 14.5L12 24L10 14.5L0 12L10 9.5L12 0Z"
                fill="#ffffff"
              />
              <circle cx="12" cy="12" r="2" fill="#4fd1ff" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function EgovContactSection({
  title = form.heading,
  description = form.description,
  brochureUrl = form.brochureUrl,
  brochureName = form.brochureName,
  emailPlaceholder = emailField.placeholder,
  buttonText = form.submitLabel,
} = {}) {
  const [downloaded, setDownloaded] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const link = document.createElement("a");
    link.href = brochureUrl;
    link.download = brochureName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setDownloaded(true);
  };

  return (
    <footer
      className="egov-footer-surface"
      id="contact"
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* ── Falling Comet & Asterisk Stars Background ── */}
      <CometBackground />

      <div
        className="egov-page-shell py-12 sm:py-16"
        style={{
          position: "relative",
          zIndex: 1,
        }}
      >
        <div className="egov-contact-panel">
          <div className="relative z-10 max-w-3xl">
            <h2>{title}</h2>
            <p>{description}</p>
          </div>

          <form className="egov-contact-form" onSubmit={handleSubmit}>
            <div className="egov-field">
              <label htmlFor="egov-name">{nameField.label}</label>
              <input
                autoComplete="name"
                id="egov-name"
                name="name"
                placeholder={nameField.placeholder}
                required
                type="text"
              />
            </div>
            <div className="egov-field">
              <label htmlFor="egov-email">{emailField.label}</label>
              <input
                autoComplete="email"
                id="egov-email"
                name="email"
                placeholder={emailPlaceholder}
                required
                type="email"
              />
            </div>
            <button className="egov-download-btn oasys-cta oasys-cta--primary" type="submit">
              {buttonText} <EgovIcon name="document" size={18} />
            </button>
            <p
              aria-live="polite"
              className={`egov-form-status ${downloaded ? "is-visible" : ""}`}
            >
              <EgovIcon name="check" size={16} />
              {form.successMessage}
            </p>
            <p className="egov-form-note">
              {form.note}
            </p>
          </form>
        </div>
      </div>
    </footer>
  );
}
