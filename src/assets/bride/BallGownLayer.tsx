import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Ball Gown outfit layer.
 * All coordinates share viewBox="0 0 200 450".
 */
export function BallGownLayer({
  primary,
  secondary = "#F5F0EB",
  accent = "#C9A96E",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Bodice ─────────────────────────────────────────────────── */}
      <path
        d="M 68 114 Q 100 106, 132 114 L 127 182 Q 100 190, 73 182 Z"
        fill={primary}
      />

      {/* Bodice center seam detail */}
      <line
        x1="100" y1="114"
        x2="100" y2="182"
        stroke={accent}
        strokeWidth="1"
        opacity="0.5"
      />

      {/* Shoulder straps */}
      <rect x="76" y="108" width="10" height="22" rx="5" fill={primary} />
      <rect x="114" y="108" width="10" height="22" rx="5" fill={primary} />

      {/* ── Skirt ──────────────────────────────────────────────────── */}
      <path
        d="M 73 180 Q 100 190, 127 180 L 180 443 Q 100 452, 20 443 Z"
        fill={primary}
      />

      {/* Skirt inner layer for depth */}
      <path
        d="M 80 188 Q 100 196, 120 188 L 162 434 Q 100 444, 38 434 Z"
        fill={secondary}
        opacity="0.65"
      />

      {/* Skirt mid-layer for volume */}
      <path
        d="M 86 194 Q 100 200, 114 194 L 148 428 Q 100 436, 52 428 Z"
        fill={secondary}
        opacity="0.35"
      />

      {/* Waist sash / ribbon */}
      <path
        d="M 73 180 Q 100 186, 127 180 L 127 188 Q 100 194, 73 188 Z"
        fill={accent}
        opacity="0.85"
      />

      {/* Hem trim */}
      <path
        d="M 20 443 Q 100 454, 180 443 Q 140 447, 100 449 Q 60 447, 20 443 Z"
        fill={accent}
        opacity="0.55"
      />
    </g>
  );
}
