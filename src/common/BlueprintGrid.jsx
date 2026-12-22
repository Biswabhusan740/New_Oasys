function BlueprintGrid({ style }) {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ ...style }}>
      <svg className="w-full h-full" style={{ opacity: 0.05 }}>
        <defs>
          <pattern
            id="al-bpg"
            x="0"
            y="0"
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M44 0L0 0 0 44"
              fill="none"
              stroke="rgba(11,92,173,1)"
              strokeWidth="0.45"
            />
          </pattern>
          <pattern
            id="al-bpg-lg"
            x="0"
            y="0"
            width="220"
            height="220"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M220 0L0 0 0 220"
              fill="none"
              stroke="rgba(11,92,173,1)"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#al-bpg)" />
        <rect width="100%" height="100%" fill="url(#al-bpg-lg)" />
      </svg>
    </div>
  );
}
export default BlueprintGrid