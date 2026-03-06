import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Fitted Gown outfit layer.
 * A sleek, body-hugging silhouette with a subtle flare below the knee.
 * All coordinates share viewBox="0 0 200 450".
 */
export function FittedGownLayer({
  primary,
  secondary = "#F5F0EB",
  accent = "#C9A96E",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Bodice ─────────────────────────────────────────────────── */}
      <path
        d="M 70 114 Q 100 106, 130 114 L 126 182 Q 100 188, 74 182 Z"
        fill={primary}
      />

      {/* V-neck/sweetheart neckline accent */}
      <path
        d="M 85 114 Q 100 122, 115 114"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Thin straps */}
      <line x1="84" y1="108" x2="86" y2="118" stroke={primary} strokeWidth="5" strokeLinecap="round" />
      <line x1="116" y1="108" x2="114" y2="118" stroke={primary} strokeWidth="5" strokeLinecap="round" />

      {/* ── Fitted skirt — narrow to mid, flares at hem ────────────── */}
      {/* Skirt body */}
      <path
        d="M 74 180 Q 100 188, 126 180 L 130 320 Q 100 328, 70 320 Z"
        fill={primary}
      />

      {/* Flare below knee */}
      <path
        d="M 70 318 Q 100 328, 130 318 L 152 445 Q 100 452, 48 445 Z"
        fill={primary}
      />

      {/* Flare inner sheen */}
      <path
        d="M 76 324 Q 100 332, 124 324 L 142 438 Q 100 444, 58 438 Z"
        fill={secondary}
        opacity="0.5"
      />

      {/* Waist accent */}
      <path
        d="M 74 180 Q 100 186, 126 180 L 126 190 Q 100 196, 74 190 Z"
        fill={accent}
        opacity="0.7"
      />

      {/* Side seam lines for depth */}
      <line x1="74" y1="188" x2="70" y2="320" stroke={accent} strokeWidth="1" opacity="0.3" />
      <line x1="126" y1="188" x2="130" y2="320" stroke={accent} strokeWidth="1" opacity="0.3" />
    </g>
  );
}
