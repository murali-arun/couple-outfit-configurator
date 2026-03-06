import { OutfitLayerProps } from "../../types/avatar";

/**
 * Groom — Indian Sherwani outfit layer.
 * Long embroidered coat with mandarin collar + churidar trousers + khussa shoes.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SherwaniLayer({
  primary,
  secondary = "#FAF0E6",
  accent = "#C9A96E",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Churidar trousers ─────────────────────────────────────────── */}
      {/* Left leg */}
      <path
        d="M 60 306 Q 76 312, 100 314 L 96 448 Q 78 450, 58 448 Z"
        fill={secondary}
        style={{ filter: "brightness(0.84)" }}
      />
      {/* Right leg */}
      <path
        d="M 140 306 Q 124 312, 100 314 L 104 448 Q 122 450, 142 448 Z"
        fill={secondary}
        style={{ filter: "brightness(0.84)" }}
      />
      {/* Churidar crinkle lines — left */}
      <path d="M 64 362 Q 72 364, 68 366" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 63 382 Q 71 384, 67 386" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 62 402 Q 70 404, 66 406" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 61 422 Q 69 424, 65 426" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      {/* Churidar crinkle lines — right */}
      <path d="M 136 362 Q 128 364, 132 366" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 137 382 Q 129 384, 133 386" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 138 402 Q 130 404, 134 406" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />
      <path d="M 139 422 Q 131 424, 135 426" fill="none" stroke="rgba(0,0,0,0.09)" strokeWidth="1.2" />

      {/* Khussa shoes (pointed-toe traditional shoes) */}
      <path d="M 54 446 Q 60 440, 80 440 Q 88 440, 84 448 Q 72 453, 56 451 Z" fill="#4A3020" />
      <path d="M 146 446 Q 140 440, 120 440 Q 112 440, 116 448 Q 128 453, 144 451 Z" fill="#4A3020" />

      {/* ── Sherwani coat — main body ─────────────────────────────────── */}
      <path
        d="M 60 108 Q 100 100, 140 108 L 138 308 Q 100 316, 62 308 Z"
        fill={primary}
      />
      {/* Left side panel depth */}
      <path
        d="M 60 108 Q 72 112, 84 116 L 82 308 Q 66 306, 60 308 Z"
        fill={primary}
        style={{ filter: "brightness(0.87)" }}
      />
      {/* Right side panel depth */}
      <path
        d="M 140 108 Q 128 112, 116 116 L 118 308 Q 134 306, 140 308 Z"
        fill={primary}
        style={{ filter: "brightness(0.87)" }}
      />

      {/* ── Mandarin collar / band collar ─────────────────────────────── */}
      <path
        d="M 86 108 Q 100 100, 114 108 L 114 120 Q 100 116, 86 120 Z"
        fill={primary}
        style={{ filter: "brightness(0.87)" }}
      />
      {/* Collar top border (gold) */}
      <path
        d="M 86 108 Q 100 100, 114 108 L 112 111 Q 100 103, 88 111 Z"
        fill={accent}
        opacity="0.75"
      />
      {/* Collar bottom border */}
      <line x1="86" y1="120" x2="114" y2="120" stroke={accent} strokeWidth="1.5" opacity="0.68" />

      {/* ── Button placket ────────────────────────────────────────────── */}
      <line x1="100" y1="118" x2="100" y2="308" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" />
      <circle cx="100" cy="140" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="162" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="184" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="206" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="228" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="250" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="272" r="2.8" fill={accent} opacity="0.76" />
      <circle cx="100" cy="292" r="2.8" fill={accent} opacity="0.76" />

      {/* ── Collar area embroidery ────────────────────────────────────── */}
      <path
        d="M 74 120 Q 100 130, 126 120 L 124 126 Q 100 136, 76 126 Z"
        fill={accent}
        opacity="0.58"
      />
      {/* Embroidery dots at collar */}
      <circle cx="82"  cy="124" r="1.5" fill={secondary} opacity="0.68" />
      <circle cx="90"  cy="124" r="1.5" fill={secondary} opacity="0.68" />
      <circle cx="100" cy="124" r="1.5" fill={secondary} opacity="0.68" />
      <circle cx="110" cy="124" r="1.5" fill={secondary} opacity="0.68" />
      <circle cx="118" cy="124" r="1.5" fill={secondary} opacity="0.68" />

      {/* ── Hem embroidery border ─────────────────────────────────────── */}
      <path
        d="M 62 308 Q 100 316, 138 308 L 136 300 Q 100 308, 64 300 Z"
        fill={accent}
        opacity="0.62"
      />
      <path
        d="M 64 300 Q 100 308, 136 300 L 134 293 Q 100 301, 66 293 Z"
        fill={secondary}
        opacity="0.42"
      />
      {/* Hem motif dots */}
      <circle cx="72"  cy="304" r="2.0" fill={accent} opacity="0.62" />
      <circle cx="84"  cy="304" r="2.0" fill={accent} opacity="0.62" />
      <circle cx="100" cy="304" r="2.0" fill={accent} opacity="0.62" />
      <circle cx="116" cy="304" r="2.0" fill={accent} opacity="0.62" />
      <circle cx="128" cy="304" r="2.0" fill={accent} opacity="0.62" />

      {/* ── Left chest embroidery motif ───────────────────────────────── */}
      <circle cx="84" cy="152" r="4.5" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.48" />
      <circle cx="84" cy="152" r="2.0" fill={accent} opacity="0.38" />
    </g>
  );
}
