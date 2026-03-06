import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Summer Dress outfit layer (casual).
 * A flowy A-line dress with thin straps.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SummerDressLayer({
  primary,
  secondary = "#FFFFFF",
  accent = "#FFB6C1",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Bodice ─────────────────────────────────────────────────── */}
      <path
        d="M 72 114 Q 100 106, 128 114 L 124 192 Q 100 198, 76 192 Z"
        fill={primary}
      />

      {/* Spaghetti straps */}
      <line x1="84" y1="108" x2="82" y2="118" stroke={primary} strokeWidth="4" strokeLinecap="round" />
      <line x1="116" y1="108" x2="118" y2="118" stroke={primary} strokeWidth="4" strokeLinecap="round" />

      {/* ── A-line skirt ───────────────────────────────────────────── */}
      <path
        d="M 76 190 Q 100 198, 124 190 L 152 440 Q 100 450, 48 440 Z"
        fill={primary}
      />

      {/* Skirt pattern layer (secondary) */}
      <path
        d="M 82 198 Q 100 206, 118 198 L 140 432 Q 100 442, 60 432 Z"
        fill={secondary}
        opacity="0.4"
      />

      {/* Floral / print dot details (accent) */}
      <circle cx="95" cy="230" r="4" fill={accent} opacity="0.6" />
      <circle cx="110" cy="260" r="3.5" fill={accent} opacity="0.55" />
      <circle cx="88" cy="290" r="3" fill={accent} opacity="0.5" />
      <circle cx="114" cy="310" r="4" fill={accent} opacity="0.6" />
      <circle cx="96" cy="345" r="3.5" fill={accent} opacity="0.5" />
      <circle cx="108" cy="380" r="3" fill={accent} opacity="0.45" />

      {/* Waist tie */}
      <path
        d="M 76 190 Q 100 196, 124 190 L 124 198 Q 100 204, 76 198 Z"
        fill={accent}
        opacity="0.75"
      />

      {/* Tie bow left */}
      <path d="M 76 194 Q 64 188, 66 196 Q 68 202, 76 198 Z" fill={accent} opacity="0.75" />
      {/* Tie bow right */}
      <path d="M 124 194 Q 136 188, 134 196 Q 132 202, 124 198 Z" fill={accent} opacity="0.75" />
    </g>
  );
}
