import { OutfitLayerProps } from "../../types/avatar";

/**
 * Groom — Indian Kurta outfit layer.
 * Mid-thigh straight kurta with V-slit collar + pajama trousers + sandals.
 * All coordinates share viewBox="0 0 200 450".
 */
export function KurtaLayer({
  primary,
  secondary = "#F5F5DC",
  accent = "#8B6F47",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Pajama trousers ───────────────────────────────────────────── */}
      {/* Left leg */}
      <path
        d="M 64 272 Q 80 278, 100 280 L 96 448 Q 78 450, 58 448 Z"
        fill={secondary}
      />
      {/* Right leg */}
      <path
        d="M 136 272 Q 120 278, 100 280 L 104 448 Q 122 450, 142 448 Z"
        fill={secondary}
      />
      {/* Pajama cuff lines */}
      <line x1="60"  y1="441" x2="92"  y2="447" stroke="rgba(0,0,0,0.11)" strokeWidth="1.2" />
      <line x1="140" y1="441" x2="108" y2="447" stroke="rgba(0,0,0,0.11)" strokeWidth="1.2" />

      {/* Sandals */}
      <ellipse cx="72"  cy="447" rx="17" ry="7" fill="#8B6F47" />
      <ellipse cx="128" cy="447" rx="17" ry="7" fill="#8B6F47" />
      {/* Sandal straps */}
      <line x1="61" y1="443" x2="82"  y2="443" stroke="#6B4F27" strokeWidth="2" strokeLinecap="round" />
      <line x1="118" y1="443" x2="139" y2="443" stroke="#6B4F27" strokeWidth="2" strokeLinecap="round" />

      {/* ── Kurta body ────────────────────────────────────────────────── */}
      <path
        d="M 62 110 Q 100 102, 138 110 L 136 274 Q 100 280, 64 274 Z"
        fill={primary}
      />

      {/* Short cap sleeves */}
      <path
        d="M 62 110 Q 50 118, 48 150 Q 56 156, 64 150 Q 64 128, 66 118 Z"
        fill={primary}
      />
      <path
        d="M 138 110 Q 150 118, 152 150 Q 144 156, 136 150 Q 136 128, 134 118 Z"
        fill={primary}
      />

      {/* ── V-slit collar ─────────────────────────────────────────────── */}
      <path
        d="M 90 110 L 96 140 L 100 144 L 104 140 L 110 110"
        fill={primary}
        style={{ filter: "brightness(0.86)" }}
      />
      {/* Collar piping */}
      <path
        d="M 90 110 L 96 140 L 100 144"
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M 110 110 L 104 140 L 100 144"
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Collar button */}
      <circle cx="100" cy="150" r="2.5" fill={accent} opacity="0.72" />
      <circle cx="100" cy="166" r="2.5" fill={accent} opacity="0.62" />

      {/* ── Side slits ────────────────────────────────────────────────── */}
      <line x1="64"  y1="234" x2="62"  y2="276" stroke="rgba(0,0,0,0.14)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="136" y1="234" x2="138" y2="276" stroke="rgba(0,0,0,0.14)" strokeWidth="1.5" strokeLinecap="round" />

      {/* ── Hem border ────────────────────────────────────────────────── */}
      <path
        d="M 64 274 Q 100 280, 136 274 L 134 268 Q 100 274, 66 268 Z"
        fill={accent}
        opacity="0.52"
      />

      {/* ── Chest pocket ──────────────────────────────────────────────── */}
      <rect
        x="72" y="154"
        width="17" height="14"
        rx="2"
        fill="none"
        stroke={accent}
        strokeWidth="1.2"
        opacity="0.42"
      />

      {/* ── Side panel depth ──────────────────────────────────────────── */}
      <path
        d="M 62 110 Q 74 114, 80 118 L 78 274 Q 64 272, 62 274 Z"
        fill={primary}
        style={{ filter: "brightness(0.91)" }}
        opacity="0.65"
      />
      <path
        d="M 138 110 Q 126 114, 120 118 L 122 274 Q 136 272, 138 274 Z"
        fill={primary}
        style={{ filter: "brightness(0.91)" }}
        opacity="0.65"
      />
    </g>
  );
}
