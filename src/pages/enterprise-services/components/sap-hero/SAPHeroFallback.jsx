export default function SAPHeroFallback({ src }) {
  return (
    <div className="sap-eo-fallback" aria-hidden="true">
      <img
        src={src}
        alt=""
        width={1344}
        height={756}
        loading="eager"
        decoding="async"
        fetchPriority="high"
        className="sap-eo-fallback-img"
      />
    </div>
  );
}
