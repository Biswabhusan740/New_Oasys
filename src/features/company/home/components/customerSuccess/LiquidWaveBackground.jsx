export function LiquidWaveBackground() {
  return (
    <div
      className="customer-success-wave-bg"
      aria-hidden="true"
    >
      <div className="customer-success-wave-bg__top-glow" />

      <div
        className="
          customer-success-wave-bg__wave
          customer-success-wave-bg__wave--primary
        "
      />

      <div
        className="
          customer-success-wave-bg__wave
          customer-success-wave-bg__wave--secondary
        "
      />

      <div className="customer-success-wave-bg__vignette" />

      <style>{`
        .customer-success-wave-bg {
          position: absolute;
          inset: 0;
          z-index: 0;

          overflow: hidden;
          pointer-events: none;

          background:
            linear-gradient(
              180deg,
              #030519 0%,
              #04071d 45%,
              #030519 100%
            );
        }


        /* ========================================
           SUBTLE UPPER AMBIENT LIGHT
           ======================================== */

        .customer-success-wave-bg__top-glow {
          position: absolute;

          width: 1100px;
          height: 650px;

          left: 50%;
          top: -420px;

          transform: translateX(-50%);

          border-radius: 50%;

          background:
            radial-gradient(
              ellipse at center,
              rgba(30, 72, 190, 0.20) 0%,
              rgba(16, 43, 120, 0.10) 38%,
              transparent 72%
            );

          filter: blur(70px);
        }


        /* ========================================
           COMMON WAVE SETTINGS
           ======================================== */

        .customer-success-wave-bg__wave {
          position: absolute;

          transform-origin: center bottom;

          will-change: transform;

          backface-visibility: hidden;
        }


        /* ========================================
           PRIMARY WAVE
           ======================================== */

        .customer-success-wave-bg__wave--primary {
          width: 150%;
          height: 520px;

          left: -25%;
          bottom: -355px;

          border-radius:
            46% 54% 0 0 /
            72% 78% 0 0;

          background:
            radial-gradient(
              ellipse at 50% 0%,

              rgba(22, 159, 255, 0.88) 0%,

              rgba(21, 111, 255, 0.64) 18%,

              rgba(29, 65, 205, 0.40) 38%,

              rgba(24, 42, 143, 0.16) 56%,

              transparent 74%
            );

          filter: blur(34px);

          opacity: 0.88;

          animation:
            customerSuccessPrimaryWave
            12s
            cubic-bezier(0.45, 0, 0.55, 1)
            infinite
            alternate;
        }


        /* ========================================
           SECONDARY WAVE
           ======================================== */

        .customer-success-wave-bg__wave--secondary {
          width: 135%;
          height: 450px;

          left: -18%;
          bottom: -335px;

          border-radius:
            54% 46% 0 0 /
            80% 68% 0 0;

          background:
            radial-gradient(
              ellipse at 52% 0%,

              rgba(38, 204, 255, 0.40) 0%,

              rgba(23, 126, 255, 0.28) 26%,

              rgba(25, 65, 190, 0.14) 49%,

              transparent 72%
            );

          filter: blur(52px);

          opacity: 0.70;

          animation:
            customerSuccessSecondaryWave
            16s
            cubic-bezier(0.45, 0, 0.55, 1)
            infinite
            alternate;
        }


        /* ========================================
           VIGNETTE
           ======================================== */

        .customer-success-wave-bg__vignette {
          position: absolute;
          inset: 0;

          z-index: 3;

          background:
            radial-gradient(
              ellipse at 50% 48%,

              transparent 20%,

              rgba(2, 5, 20, 0.10) 58%,

              rgba(1, 3, 14, 0.44) 100%
            );
        }


        /* ========================================
           PRIMARY WAVE MOTION
           ======================================== */

        @keyframes customerSuccessPrimaryWave {

          0% {
            transform:
              translate3d(-3%, 6%, 0)
              scaleX(1.02)
              scaleY(0.90)
              rotate(-1.5deg);
          }

          25% {
            transform:
              translate3d(1%, 0%, 0)
              scaleX(1.08)
              scaleY(1.02)
              rotate(0deg);
          }

          50% {
            transform:
              translate3d(4%, -7%, 0)
              scaleX(1.13)
              scaleY(1.10)
              rotate(1.2deg);
          }

          75% {
            transform:
              translate3d(-1%, -3%, 0)
              scaleX(1.05)
              scaleY(1.04)
              rotate(0deg);
          }

          100% {
            transform:
              translate3d(-5%, 4%, 0)
              scaleX(0.98)
              scaleY(0.94)
              rotate(-1deg);
          }
        }


        /* ========================================
           SECONDARY WAVE MOTION
           ======================================== */

        @keyframes customerSuccessSecondaryWave {

          0% {
            transform:
              translate3d(5%, 3%, 0)
              scaleX(0.96)
              scaleY(0.92)
              rotate(1deg);
          }

          33% {
            transform:
              translate3d(-2%, -4%, 0)
              scaleX(1.07)
              scaleY(1.06)
              rotate(-0.5deg);
          }

          66% {
            transform:
              translate3d(-5%, -8%, 0)
              scaleX(1.12)
              scaleY(1.12)
              rotate(-1deg);
          }

          100% {
            transform:
              translate3d(3%, 1%, 0)
              scaleX(1.02)
              scaleY(0.96)
              rotate(0.5deg);
          }
        }


        /* ========================================
           ACCESSIBILITY
           ======================================== */

        @media (prefers-reduced-motion: reduce) {

          .customer-success-wave-bg__wave--primary,
          .customer-success-wave-bg__wave--secondary {
            animation: none;
          }

        }
      `}</style>
    </div>
  );
}
