import { motion } from "motion/react";
import { TechLogo } from "../../../technology/TechLogos";

/* =========================================================
   PREMIUM GLASS SPHERE
   ========================================================= */

export function GlassSphere({
  cx,
  cy,
  r,
  color,
  name,
  label,
  active,
  onEnter,
  onLeave,
  onTap,
  inView,
  delay,
}) {
  const safeId =
    `sg-${name.replace(/[.\s/+&]/g, "")}`;

  /*
   * Small spheres use proportionally larger text.
   *
   * This keeps labels such as:
   *
   * AWS
   * SAP
   * GIS
   * K8s
   * BI
   * PG
   *
   * readable without making the sphere itself too large.
   */

  const getFontSize = () => {
    /* Supporting sphere */

    if (r <= 4.2) {
      if (label.length <= 2) {
        return r * 0.72;
      }

      if (label.length === 3) {
        return r * 0.64;
      }

      if (label.length === 4) {
        return r * 0.54;
      }

      if (label.length === 5) {
        return r * 0.46;
      }

      return r * 0.39;
    }

    /* Primary sphere */

    if (label.length <= 2) {
      return r * 0.54;
    }

    if (label.length === 3) {
      return r * 0.5;
    }

    if (label.length === 4) {
      return r * 0.44;
    }

    if (label.length <= 6) {
      return r * 0.37;
    }

    return r * 0.32;
  };

  const font = getFontSize();

  /*
   * Invisible interaction area.
   *
   * Small spheres remain visually 3.9 radius,
   * but the mouse target is larger.
   */

  const hitRadius =
    Math.max(
      r * 1.35,
      r + 1.2,
    );

  return (
    <motion.g
      style={{
        transformOrigin:
          `${cx}px ${cy}px`,

        cursor: "pointer",
      }}
      initial={{
        opacity: 0,
        scale: 0.55,
      }}
      animate={
        inView
          ? {
              opacity: 1,
              scale: 1,
            }
          : {
              opacity: 0,
              scale: 0.55,
            }
      }
      transition={{
        type: "spring",
        stiffness: 220,
        damping: 20,
        delay,
      }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onTap}
    >
      {/* =====================================================
          INVISIBLE HIT AREA

          Important:
          This makes small nodes much easier to interact with.
         ===================================================== */}

      <circle
        cx={cx}
        cy={cy}
        r={hitRadius}
        fill="transparent"
        pointerEvents="all"
      />

      {/* =====================================================
          SPHERE ANIMATION GROUP
         ===================================================== */}

      <motion.g
        style={{
          transformOrigin:
            `${cx}px ${cy}px`,

          pointerEvents: "none",
        }}
        animate={{
          scale:
            active
              ? 1.14
              : 1,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 24,
        }}
      >
        {/* ===================================================
            ACTIVE AMBIENT GLOW
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r * 1.65}
          fill={color}
          opacity={
            active
              ? 0.13
              : 0
          }
          style={{
            filter:
              `blur(${Math.max(
                r * 0.42,
                0.7,
              )}px)`,

            transition:
              "opacity 300ms ease",
          }}
        />

        {/* ===================================================
            FLOATING SHADOW
           =================================================== */}

        <ellipse
          cx={cx}
          cy={cy + r * 1.03}
          rx={r * 0.68}
          ry={r * 0.17}
          fill="rgba(7,37,68,0.16)"
          style={{
            filter:
              `blur(${Math.max(
                r * 0.22,
                0.4,
              )}px)`,
          }}
        />

        {/* ===================================================
            MAIN GLASS BODY
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={`url(#${safeId})`}
          stroke={
            active
              ? "rgba(255,255,255,0.94)"
              : "rgba(255,255,255,0.64)"
          }
          strokeWidth={
            Math.max(
              r * 0.04,
              0.1,
            )
          }
          style={{
            transition:
              "stroke 300ms ease, filter 300ms ease",

            filter:
              active
                ? `drop-shadow(
                    0 ${r * 0.32}px
                    ${r * 0.58}px
                    ${color}55
                  )`
                : `drop-shadow(
                    0 ${r * 0.2}px
                    ${r * 0.36}px
                    rgba(13,59,97,0.14)
                  )`,
          }}
        />

        {/* ===================================================
            LOWER INTERNAL DEPTH
           =================================================== */}

        <ellipse
          cx={cx}
          cy={cy + r * 0.52}
          rx={r * 0.62}
          ry={r * 0.24}
          fill="rgba(0,27,58,0.13)"
          style={{
            filter:
              `blur(${Math.max(
                r * 0.06,
                0.12,
              )}px)`,
          }}
        />

        {/* ===================================================
            PRIMARY REFLECTION
           =================================================== */}

        {/* <ellipse
          cx={cx - r * 0.25}
          cy={cy - r * 0.37}
          rx={r * 0.33}
          ry={r * 0.15}
          fill="rgba(255,255,255,0.82)"
          transform={
            `rotate(-16 ${cx} ${cy})`
          }
        /> */}

        {/* ===================================================
            REFLECTION FADE
           =================================================== */}

        <ellipse
          cx={cx - r * 0.19}
          cy={cy - r * 0.25}
          rx={r * 0.43}
          ry={r * 0.24}
          fill="rgba(255,255,255,0.075)"
          transform={
            `rotate(-16 ${cx} ${cy})`
          }
        />

        {/* ===================================================
            SPECULAR DOT
           =================================================== */}

        <circle
          cx={cx + r * 0.35}
          cy={cy - r * 0.19}
          r={r * 0.055}
          fill="rgba(255,255,255,0.54)"
        />

        {/* ===================================================
            INNER GLASS RIM
           =================================================== */}

        <circle
          cx={cx}
          cy={cy}
          r={r * 0.93}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={
            Math.max(
              r * 0.025,
              0.06,
            )
          }
        />

        {/* ===================================================
            LOWER CURVATURE
           =================================================== */}

        <path
          d={`
            M ${cx - r * 0.58}
              ${cy + r * 0.58}

            Q ${cx}
              ${cy + r * 0.92}

              ${cx + r * 0.58}
              ${cy + r * 0.58}
          `}
          fill="none"
          stroke="rgba(0,27,58,0.11)"
          strokeWidth={
            Math.max(
              r * 0.035,
              0.07,
            )
          }
          strokeLinecap="round"
        />

        {/* ===================================================
            OFFICIAL TECHNOLOGY LOGO EMBLEM
           =================================================== */}

        <foreignObject
          x={cx - r * 0.72}
          y={cy - r * 0.72}
          width={r * 1.44}
          height={r * 1.44}
          style={{ pointerEvents: "none", overflow: "visible" }}
        >
          <div
            xmlns="http://www.w3.org/1999/xhtml"
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "9999px",
              background: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(15,42,69,0.08)",
              boxShadow: "0 2px 6px rgba(15,42,69,0.16)",
              padding: "18%",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <TechLogo id={name || label} size="100%" className="w-full h-full object-contain" />
          </div>
        </foreignObject>
      </motion.g>
    </motion.g>
  );
}
