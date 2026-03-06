import { OutfitLayerProps } from "../../types/avatar";

/**
 * Groom — Tuxedo outfit layer.
 * All coordinates share viewBox="0 0 200 450".
 */
export function TuxedoLayer({
  primary,
  secondary = "#FFFFFF",
  accent = "#C9A96E",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Shirt (white center strip) ──────────────────────────────── */}
      <path
        d="M 90 120 Q 100 116, 110 120 L 114 290 Q 100 296, 86 290 Z"
        fill={secondary}
      />

      {/* Shirt buttons */}
      <circle cx="100" cy="148" r="2.5" fill={accent} opacity="0.8" />
      <circle cx="100" cy="165" r="2.5" fill={accent} opacity="0.8" />
      <circle cx="100" cy="182" r="2.5" fill={accent} opacity="0.8" />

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

      {/* ── Left lapel ─────────────────────────────────────────────── */}
      <path
        d="M 90 114 L 74 138 L 86 158 L 90 148 Z"
        fill={primary}
      />

      {/* ── Right lapel ────────────────────────────────────────────── */}
      <path
        d="M 110 114 L 126 138 L 114 158 L 110 148 Z"
        fill={primary}
      />

      {/* ── Collar / lapel facing (satin-look lighter shade) ──────── */}
      <path
        d="M 90 114 L 74 138 L 82 148 L 90 132 Z"
        fill="rgba(255,255,255,0.18)"
      />
      <path
        d="M 110 114 L 126 138 L 118 148 L 110 132 Z"
        fill="rgba(255,255,255,0.18)"
      />

      {/* ── Bow tie ────────────────────────────────────────────────── */}
      {/* Left wing */}
      <path d="M 84 132 Q 80 138, 84 144 L 99 140 Z" fill={accent} />
      {/* Right wing */}
      <path d="M 116 132 Q 120 138, 116 144 L 101 140 Z" fill={accent} />
      {/* Knot */}
      <ellipse cx="100" cy="138" rx="5" ry="6" fill={accent} />

      {/* ── Pocket square ──────────────────────────────────────────── */}
      <path
        d="M 66 162 Q 70 152, 76 162 L 74 172 Q 68 172, 64 172 Z"
        fill={secondary}
        opacity="0.9"
      />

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
      {/* Center crease (depth) */}
      <line x1="100" y1="300" x2="98" y2="448" stroke="rgba(0,0,0,0.12)" strokeWidth="1.5" />

      {/* ── Shoes ──────────────────────────────────────────────────── */}
      <ellipse cx="72" cy="447" rx="18" ry="7" fill="#1A1A1A" />
      <ellipse cx="128" cy="447" rx="18" ry="7" fill="#1A1A1A" />
    </g>
  );
}
