/**
 * Groom — Glasses overlay layer.
 * All coordinates share viewBox="0 0 200 450".
 */
export function GlassesLayer() {
  const frameColor = "#2C2C2C";

  return (
    <g>
      {/* Left lens */}
      <rect
        x="71"
        y="53"
        width="26"
        height="20"
        rx="5"
        fill="rgba(180,220,255,0.15)"
        stroke={frameColor}
        strokeWidth="2.5"
      />
      {/* Right lens */}
      <rect
        x="103"
        y="53"
        width="26"
        height="20"
        rx="5"
        fill="rgba(180,220,255,0.15)"
        stroke={frameColor}
        strokeWidth="2.5"
      />
      {/* Bridge */}
      <line x1="97" y1="63" x2="103" y2="63" stroke={frameColor} strokeWidth="2.5" />
      {/* Left temple arm */}
      <line x1="71" y1="61" x2="66" y2="57" stroke={frameColor} strokeWidth="2" strokeLinecap="round" />
      {/* Right temple arm */}
      <line x1="129" y1="61" x2="134" y2="57" stroke={frameColor} strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}
