import { OutfitLayerProps } from "../../types/avatar";

/**
 * Groom — Classic Suit outfit layer.
 * Single-breasted jacket with a straight tie.
 * All coordinates share viewBox="0 0 200 450".
 */
export function ClassicSuitLayer({
  primary,
  secondary = "#FFFFFF",
  accent = "#8B1A1A",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Shirt ──────────────────────────────────────────────────── */}
      <path
        d="M 90 120 Q 100 116, 110 120 L 114 290 Q 100 296, 86 290 Z"
        fill={secondary}
      />

      {/* Shirt buttons */}
      <circle cx="100" cy="160" r="2" fill="rgba(0,0,0,0.2)" />
      <circle cx="100" cy="176" r="2" fill="rgba(0,0,0,0.2)" />
      <circle cx="100" cy="192" r="2" fill="rgba(0,0,0,0.2)" />

      {/* ── Left jacket panel ──────────────────────────────────────── */}
      <path
        d="M 58 108 Q 72 110, 90 114 L 88 292 Q 72 288, 58 290 Z"
        fill={primary}
      />

      {/* ── Right jacket panel ─────────────────────────────────────── */}
      <path
        d="M 142 108 Q 128 110, 110 114 L 112 292 Q 128 288, 142 290 Z"
        fill={primary}
      />

      {/* Notch lapels (classic cut) */}
      {/* Left lapel */}
      <path
        d="M 90 114 L 72 140 L 84 156 L 90 142 Z"
        fill="rgba(255,255,255,0.15)"
      />
      {/* Right lapel */}
      <path
        d="M 110 114 L 128 140 L 116 156 L 110 142 Z"
        fill="rgba(255,255,255,0.15)"
      />

      {/* ── Straight tie ───────────────────────────────────────────── */}
      <path
        d="M 95 130 L 105 130 L 108 258 L 100 266 L 92 258 Z"
        fill={accent}
      />
      {/* Tie knot */}
      <path
        d="M 95 130 Q 100 124, 105 130 L 103 140 Q 100 138, 97 140 Z"
        fill={accent}
        style={{ filter: "brightness(0.85)" }}
      />
      {/* Tie highlight stripe */}
      <line x1="100" y1="144" x2="100" y2="256" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

      {/* ── Single jacket button ───────────────────────────────────── */}
      <circle cx="100" cy="220" r="4" fill={primary} stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

      {/* ── Pants ──────────────────────────────────────────────────── */}
      {/* Left leg */}
      <path
        d="M 58 290 Q 72 298, 100 300 L 96 448 Q 80 450, 56 448 Z"
        fill={primary}
      />
      {/* Right leg */}
      <path
        d="M 142 290 Q 128 298, 100 300 L 104 448 Q 120 450, 144 448 Z"
        fill={primary}
      />
      {/* Center crease */}
      <line x1="100" y1="300" x2="98" y2="448" stroke="rgba(0,0,0,0.10)" strokeWidth="1.5" />

      {/* ── Shoes ──────────────────────────────────────────────────── */}
      <ellipse cx="72" cy="447" rx="18" ry="7" fill="#2C1B0E" />
      <ellipse cx="128" cy="447" rx="18" ry="7" fill="#2C1B0E" />
    </g>
  );
}
