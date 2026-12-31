export function HoverBorderGradient({
  children,
  className = "",
  ...props
}) {
  return (
    <>
      <style>{`
        @property --oasys-angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes oasys-border-spin {
          from {
            --oasys-angle: 0deg;
          }

          to {
            --oasys-angle: 360deg;
          }
        }

        .oasys-case-cta {
          position: relative;

          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 14px;

          height: 52px;
          padding: 0 26px;

          flex-shrink: 0;

          border: 1px solid transparent;
          border-radius: 999px;

          background:
            linear-gradient(
              135deg,
              rgba(6, 25, 43, 0.94),
              rgba(4, 18, 34, 0.98)
            ) padding-box,

            conic-gradient(
              from var(--oasys-angle),

              rgba(60, 190, 255, 0.18) 0deg,
              rgba(60, 190, 255, 0.18) 70deg,

              #27c9ff 100deg,
              #dff8ff 120deg,
              #ffffff 130deg,
              #29c5ff 145deg,

              rgba(60, 190, 255, 0.18) 180deg,
              rgba(60, 190, 255, 0.18) 360deg
            ) border-box;

          color: #ffffff;

          font-family: var(--font-label, Arial, 'Helvetica Neue', Helvetica, sans-serif);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.01em;

          white-space: nowrap;

          cursor: pointer;

          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.12),
            inset 0 -1px 0 rgba(0, 122, 190, 0.12),
            0 8px 28px rgba(0, 102, 180, 0.14);

          animation:
            oasys-border-spin 3.2s linear infinite;

          transition:
            transform 260ms cubic-bezier(0.16, 1, 0.3, 1),
            box-shadow 260ms ease,
            background 260ms ease;
        }

        .oasys-case-cta:hover {
          transform: translateY(-2px);

          background:
            linear-gradient(
              135deg,
              rgba(8, 33, 55, 0.96),
              rgba(5, 23, 42, 0.98)
            ) padding-box,

            conic-gradient(
              from var(--oasys-angle),

              rgba(50, 200, 255, 0.24) 0deg,
              rgba(50, 200, 255, 0.24) 65deg,

              #2bd6ff 95deg,
              #ffffff 122deg,
              #ffffff 132deg,
              #248cff 160deg,

              rgba(50, 200, 255, 0.24) 200deg,
              rgba(50, 200, 255, 0.24) 360deg
            ) border-box;

          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.18),
            0 12px 36px rgba(0, 157, 255, 0.24);
        }

        .oasys-case-cta:active {
          transform: translateY(0) scale(0.98);
        }

        .oasys-case-cta:focus-visible {
          outline: 2px solid rgba(73, 200, 255, 0.9);
          outline-offset: 4px;
        }

        .oasys-case-cta__arrow {
          display: inline-block;

          font-size: 18px;
          font-weight: 400;
          line-height: 1;

          transform: translateX(0);

          transition:
            transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .oasys-case-cta:hover .oasys-case-cta__arrow {
          transform: translateX(5px);
        }

        @media (prefers-reduced-motion: reduce) {
          .oasys-case-cta {
            animation: none;
          }

          .oasys-case-cta,
          .oasys-case-cta__arrow {
            transition: none;
          }
        }
      `}</style>

      <button
        {...props}
        className={`oasys-case-cta ${className}`}
      >
        {children}
      </button>
    </>
  );
}
