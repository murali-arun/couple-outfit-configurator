import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Indian Saree outfit layer.
 * Blouse + wrapped drape body + pleated hem + pallu over left shoulder.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SareeLayer({
  primary,
  secondary = "#FFFFFF",
  accent = "#DAA520",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Saree wrapped body ────────────────────────────────────────── */}
      <path
        d="M 76 150 Q 100 156, 130 152 L 136 360 Q 100 368, 64 360 Z"
        fill={primary}
        opacity="0.92"
      />

      {/* ── Pleat lines suggesting folds ─────────────────────────────── */}
      <path d="M 90 198 Q 91 280, 90 356" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.22" />
      <path d="M 95 198 Q 96 280, 95 356" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.24" />
      <path d="M 100 198 Q 101 280, 100 356" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.22" />
      <path d="M 105 198 Q 106 280, 105 356" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.24" />
      <path d="M 110 198 Q 111 280, 110 356" fill="none" stroke={secondary} strokeWidth="1.2" opacity="0.22" />

      {/* ── Pleated fan hem ───────────────────────────────────────────── */}
      <path
        d="M 66 356 Q 100 366, 134 356 L 138 445 Q 100 452, 62 445 Z"
        fill={primary}
      />
      {/* Hem gold border */}
      <path
        d="M 62 445 Q 100 452, 138 445 L 136 437 Q 100 444, 64 437 Z"
        fill={accent}
        opacity="0.88"
      />
      {/* Hem inner trim */}
      <path
        d="M 64 437 Q 100 444, 136 437 L 134 431 Q 100 438, 66 431 Z"
        fill={secondary}
        opacity="0.48"
      />

      {/* ── Pallu — diagonal drape from left shoulder ─────────────────── */}
      <path
        d="M 72 114 Q 82 136, 126 166 Q 140 176, 138 226 Q 148 214, 146 170 Q 140 128, 116 112 Z"
        fill={secondary}
        opacity="0.70"
      />
      {/* Pallu falling tail — right side */}
      <path
        d="M 136 224 Q 148 258, 144 340 Q 154 328, 152 260 Q 150 216, 138 208 Z"
        fill={secondary}
        opacity="0.60"
      />
      {/* Pallu border — along diagonal edge */}
      <path
        d="M 72 114 Q 82 138, 128 170 L 124 164 Q 80 134, 70 120 Z"
        fill={accent}
        opacity="0.62"
      />
      {/* Pallu bottom border */}
      <path
        d="M 136 338 Q 148 360, 144 392 Q 154 382, 156 360 Q 154 334, 140 324 Z"
        fill={accent}
        opacity="0.58"
      />
      {/* Pallu embroidery dots */}
      <circle cx="84"  cy="141" r="2.0" fill={accent} opacity="0.70" />
      <circle cx="102" cy="156" r="2.0" fill={accent} opacity="0.70" />
      <circle cx="120" cy="167" r="2.0" fill={accent} opacity="0.70" />
      <circle cx="140" cy="332" r="2.2" fill={accent} opacity="0.68" />
      <circle cx="142" cy="352" r="2.2" fill={accent} opacity="0.68" />
      <circle cx="144" cy="372" r="2.2" fill={accent} opacity="0.68" />

      {/* ── Blouse ────────────────────────────────────────────────────── */}
      <path
        d="M 74 112 Q 100 104, 126 112 L 124 152 Q 100 158, 76 152 Z"
        fill={primary}
      />
      {/* Scoop neckline accent */}
      <path
        d="M 84 112 Q 100 122, 116 112"
        fill="none"
        stroke={accent}
        strokeWidth="2"
        opacity="0.80"
      />
      {/* Blouse top border */}
      <path
        d="M 74 112 Q 100 104, 126 112 L 124 118 Q 100 110, 76 118 Z"
        fill={accent}
        opacity="0.75"
      />
      {/* Blouse hem border */}
      <line x1="76" y1="152" x2="124" y2="152" stroke={accent} strokeWidth="1.8" opacity="0.78" />

      {/* Shoulder straps */}
      <rect x="80"  y="106" width="9" height="16" rx="4.5" fill={primary} />
      <rect x="111" y="106" width="9" height="16" rx="4.5" fill={primary} />
    </g>
  );
}
