import { OutfitLayerProps } from "../../types/avatar";

/**
 * Groom — Smart Casual outfit layer.
 * Chinos + polo shirt.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SmartCasualLayer({
  primary,
  secondary = "#D4C5A9",
  accent = "#8B6F47",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Polo shirt ─────────────────────────────────────────────── */}
      {/* Shirt body */}
      <path
        d="M 60 110 Q 100 102, 140 110 L 140 262 Q 100 270, 60 262 Z"
        fill={primary}
      />

      {/* Left sleeve */}
      <path
        d="M 60 110 Q 44 118, 40 160 Q 46 168, 56 164 Q 56 134, 64 118 Z"
        fill={primary}
      />

      {/* Right sleeve */}
      <path
        d="M 140 110 Q 156 118, 160 160 Q 154 168, 144 164 Q 144 134, 136 118 Z"
        fill={primary}
      />

      {/* Collar (polo collar — folded) */}
      {/* Left collar */}
      <path
        d="M 88 110 Q 86 100, 92 96 L 100 112 Q 94 110, 88 110 Z"
        fill={primary}
        style={{ filter: "brightness(0.9)" }}
      />
      {/* Right collar */}
      <path
        d="M 112 110 Q 114 100, 108 96 L 100 112 Q 106 110, 112 110 Z"
        fill={primary}
        style={{ filter: "brightness(0.9)" }}
      />

      {/* Collar placket / buttons */}
      <line x1="100" y1="114" x2="100" y2="144" stroke={accent} strokeWidth="1.5" opacity="0.5" />
      <circle cx="100" cy="136" r="2.5" fill={accent} opacity="0.6" />

      {/* Shirt hem */}
      <line x1="60" y1="260" x2="140" y2="260" stroke={accent} strokeWidth="1.5" opacity="0.3" />

      {/* ── Chinos ─────────────────────────────────────────────────── */}
      {/* Waistband */}
      <path
        d="M 60 260 Q 100 268, 140 260 L 140 278 Q 100 286, 60 278 Z"
        fill={secondary}
        style={{ filter: "brightness(0.92)" }}
      />

      {/* Belt */}
      <path
        d="M 60 260 Q 100 266, 140 260 L 140 266 Q 100 272, 60 266 Z"
        fill={accent}
        opacity="0.8"
      />
      {/* Belt buckle */}
      <rect x="95" y="260" width="10" height="7" rx="1" fill={accent} />
      <rect x="97" y="262" width="6" height="3" rx="1" fill="rgba(255,255,255,0.4)" />

      {/* Left leg */}
      <path
        d="M 60 276 Q 78 284, 100 286 L 94 448 Q 76 450, 56 448 Z"
        fill={secondary}
      />
      {/* Right leg */}
      <path
        d="M 140 276 Q 122 284, 100 286 L 106 448 Q 124 450, 144 448 Z"
        fill={secondary}
      />

      {/* Trouser crease */}
      <line x1="78" y1="290" x2="74" y2="448" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />
      <line x1="122" y1="290" x2="126" y2="448" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" />

      {/* ── Casual shoes / loafers ─────────────────────────────────── */}
      <ellipse cx="72" cy="447" rx="18" ry="7" fill="#5C3D1E" />
      <ellipse cx="128" cy="447" rx="18" ry="7" fill="#5C3D1E" />
    </g>
  );
}
