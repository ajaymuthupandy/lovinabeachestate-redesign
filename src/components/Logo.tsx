/**
 * Vector rebuild of the original raster logo (LOVINA / BEACH ESTATE / ~ BALI ~).
 * Transparent, inherits colour from `currentColor`, sharp at any size.
 */
export default function Logo({ className = "", title = "Lovina Beach Estate Bali" }: { className?: string; title?: string }) {
  const wave = "q4 -3.2 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0";
  return (
    <svg className={`logo ${className}`} viewBox="0 0 200 84" role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      <text x="-5.7" y="36" textLength="207.9" lengthAdjust="spacingAndGlyphs" fontSize="42" fontWeight="200" fill="currentColor">
        LOVINA
      </text>
      <text x="100" y="57" textAnchor="middle" textLength="202.1" lengthAdjust="spacing" fontSize="12.5" fontWeight="300" fill="currentColor" opacity="0.88">
        BEACH ESTATE
      </text>
      <text x="100" y="80" textAnchor="middle" textLength="44" lengthAdjust="spacing" fontSize="15" fontWeight="400" fill="currentColor">
        BALI
      </text>
      <g fill="none" stroke="var(--turquoise)" strokeWidth="1.8" strokeLinecap="round">
        <path className="logo__wave" pathLength={1} d={`M1 75 ${wave}`} />
        <path className="logo__wave logo__wave--r" pathLength={1} d={`M136 75 ${wave}`} />
      </g>
    </svg>
  );
}
