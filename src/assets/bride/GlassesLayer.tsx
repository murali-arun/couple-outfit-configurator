/**
 * Bride — Glasses overlay layer.
 * All coordinates share viewBox="0 0 200 450".
 */
export function GlassesLayer() {
  const frameColor = "#2C2C2C";

  return (
    <g>
      {/* Left lens */}
      <ellipse
        cx="86"
        cy="63"
        rx="14"
        ry="11"
        fill="rgba(180,220,255,0.15)"
        stroke={frameColor}
        strokeWidth="2.5"
      />
      {/* Right lens */}
      <ellipse
        cx="114"
        cy="63"
        rx="14"
        ry="11"
        fill="rgba(180,220,255,0.15)"
        stroke={frameColor}
        strokeWidth="2.5"
      />
      {/* Bridge */}
      <line x1="100" y1="63" x2="100" y2="63" stroke={frameColor} strokeWidth="2.5" />
      <path d="M 99 63 Q 100 60, 101 63" fill="none" stroke={frameColor} strokeWidth="2" />
      {/* Left temple arm */}
      <line x1="72" y1="62" x2="67" y2="58" stroke={frameColor} strokeWidth="2" strokeLinecap="round" />
      {/* Right temple arm */}
      <line x1="128" y1="62" x2="133" y2="58" stroke={frameColor} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}
