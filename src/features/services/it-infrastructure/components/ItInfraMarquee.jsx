/* Endless logo strip: pauses on hover, fades at both edges */
export function Marquee({ children, reverse = false, duration = 50, repeat = 1 }) {
  return (
    <div className="infra-marquee overflow-hidden">
      <div className={`infra-marquee__track ${reverse ? "is-reverse" : ""}`} style={{ animationDuration: `${duration}s` }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center gap-6 pr-6" aria-hidden={k === 1 ? "true" : undefined}>
            {Array.from({ length: repeat }, (_, r) => (
              <div key={r} className="flex shrink-0 items-center gap-6">{children}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
