/**
 * The turquoise wave from the logo, as a reusable drawing.
 * Paths are twice the visible width and slide by exactly one period, so the loop is seamless.
 */

export function wavePath(width: number, period: number, amp: number, y: number) {
  const half = period / 2;
  let d = `M0 ${y} q${period / 4} ${-amp} ${half} 0`;
  for (let x = half; x < width; x += half) d += ` t${half} 0`;
  return d;
}

/** One or more flowing wave lines. */
export function WaveLines({
  className = "",
  lines = 3,
  height = 60,
  color = "var(--turquoise)",
}: {
  className?: string;
  lines?: number;
  height?: number;
  color?: string;
}) {
  const W = 1600;
  return (
    <svg className={`wave-lines ${className}`} viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => {
        const period = 64 + i * 18;
        const y = (height / (lines + 1)) * (i + 1);
        return (
          <path
            key={i}
            d={wavePath(W * 2, period, 7 - i, y)}
            fill="none"
            stroke={color}
            strokeWidth={2}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            opacity={1 - i * 0.25}
            style={{ "--period": `${-period * (8 - i * 2)}px`, "--dur": `${9 + i * 4}s` } as React.CSSProperties}
          />
        );
      })}
    </svg>
  );
}

/** A filled wave that forms the top edge of a section, in that section's colour. */
export function WaveEdge({ color, className = "" }: { color: string; className?: string }) {
  const W = 1600;
  const H = 36;
  const period = 200;
  const d = `${wavePath(W * 2, period, 12, 14)} L${W * 2} ${H} L0 ${H} Z`;
  return (
    <svg className={`wave-edge ${className}`} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill={color} style={{ "--period": `${-period * 2}px`, "--dur": "14s" } as React.CSSProperties} />
    </svg>
  );
}
