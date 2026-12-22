/** Ambient background: gradient mesh, drifting blobs, light rays, particles. */
export function AmbientBackdrop() {
  const particles = Array.from({ length: 26 }, (_, i) => ({
    left: (i * 37) % 100,
    top: (i * 61) % 100,
    size: 2 + ((i * 7) % 5),
    delay: (i % 9) * 1.4,
    duration: 22 + ((i * 5) % 18),
  }));

  return (
    <div
      aria-hidden
      className="pointer-events-none inset-0  overflow-hidden ambient-mesh"
    >
      <div
        className="absolute -left-[18vw] top-[-12vh] h-[62vh] w-[62vh] rounded-full blur-[90px]"
        style={{
          background: "radial-gradient(circle, rgba(11,108,255,0.28), transparent 70%)",
          animation: "drift 34s ease-in-out infinite",
        }}
      />
      <div
        className="absolute right-[-12vw] top-[24vh] h-[54vh] w-[54vh] rounded-full blur-[110px]"
        style={{
          background: "radial-gradient(circle, rgba(125,231,255,0.4), transparent 70%)",
          animation: "drift 46s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute bottom-[-16vh] left-[38vw] h-[58vh] w-[58vh] rounded-full blur-[100px]"
        style={{
          background: "radial-gradient(circle, rgba(100,200,255,0.32), transparent 70%)",
          animation: "drift 52s ease-in-out infinite",
        }}
      />
      <div
        className="absolute inset-y-[-20%] left-1/4 w-[38vw]"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.85), transparent)",
          filter: "blur(40px)",
          animation: "ray-sweep 28s ease-in-out infinite",
        }}
      />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            background: "rgba(11,108,255,0.35)",
            boxShadow: "0 0 12px rgba(100,200,255,0.9)",
            animation: `float-slow ${p.duration}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
