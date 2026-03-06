import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Indian Lehenga outfit layer.
 * Blouse + heavily flared skirt + dupatta drape.
 * All coordinates share viewBox="0 0 200 450".
 */
export function LehengaLayer({
  primary,
  secondary = "#FFF8E1",
  accent = "#FFB300",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Dupatta — hangs from left shoulder behind body ─────────── */}
      <path
        d="M 72 114 Q 54 132, 38 212 Q 34 262, 36 322 Q 42 310, 46 258 Q 58 168, 74 138 Z"
        fill={secondary}
        opacity="0.70"
      />
      <path
        d="M 36 318 Q 30 364, 34 402 Q 42 392, 44 354 Z"
        fill={secondary}
        opacity="0.58"
      />
      {/* Dupatta gold border */}
      <path
        d="M 72 114 Q 60 136, 44 216 L 46 222 Q 64 144, 74 122 Z"
        fill={accent}
        opacity="0.55"
      />
      {/* Dupatta hem dots */}
      <circle cx="37" cy="324" r="2.2" fill={accent} opacity="0.65" />
      <circle cx="35" cy="342" r="2.2" fill={accent} opacity="0.60" />
      <circle cx="36" cy="360" r="2.2" fill={accent} opacity="0.65" />

      {/* ── Lehenga skirt — very full flare ──────────────────────────── */}
      <path
        d="M 76 164 Q 100 170, 124 164 L 180 446 Q 100 455, 20 446 Z"
        fill={primary}
      />
      {/* Inner volume layers */}
      <path
        d="M 82 170 Q 100 176, 118 170 L 164 438 Q 100 447, 36 438 Z"
        fill={secondary}
        opacity="0.36"
      />
      <path
        d="M 88 176 Q 100 182, 112 176 L 148 432 Q 100 440, 52 432 Z"
        fill={secondary}
        opacity="0.18"
      />
      {/* Gold hem border — main */}
      <path
        d="M 20 446 Q 100 455, 180 446 L 178 437 Q 100 446, 22 437 Z"
        fill={accent}
        opacity="0.88"
      />
      {/* Hem border inner trim */}
      <path
        d="M 24 437 Q 100 445, 176 437 L 174 430 Q 100 438, 26 430 Z"
        fill={secondary}
        opacity="0.52"
      />
      {/* Hem embroidery dots */}
      <circle cx="40"  cy="441" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="60"  cy="442" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="80"  cy="442" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="100" cy="443" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="120" cy="442" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="140" cy="442" r="2.2" fill={accent} opacity="0.70" />
      <circle cx="160" cy="441" r="2.2" fill={accent} opacity="0.70" />

      {/* Waistband */}
      <path
        d="M 76 164 Q 100 170, 124 164 L 124 172 Q 100 178, 76 172 Z"
        fill={accent}
        opacity="0.90"
      />

      {/* ── Blouse ────────────────────────────────────────────────────── */}
      <path
        d="M 72 112 Q 100 104, 128 112 L 126 158 Q 100 162, 74 158 Z"
        fill={primary}
      />
      {/* Sweetheart neckline panel */}
      <path
        d="M 83 112 Q 100 124, 117 112 L 115 116 Q 100 128, 85 116 Z"
        fill={secondary}
        opacity="0.48"
      />
      {/* Blouse top border */}
      <path
        d="M 72 112 Q 100 104, 128 112 L 126 117 Q 100 109, 74 117 Z"
        fill={accent}
        opacity="0.78"
      />
      {/* Blouse hem border */}
      <line x1="74" y1="158" x2="126" y2="158" stroke={accent} strokeWidth="2" opacity="0.78" />
      {/* Blouse center embroidery motif */}
      <circle cx="100" cy="134" r="3.5" fill={accent} opacity="0.50" />
      <circle cx="88"  cy="138" r="2.0" fill={accent} opacity="0.38" />
      <circle cx="112" cy="138" r="2.0" fill={accent} opacity="0.38" />

      {/* Shoulder straps */}
      <rect x="78"  y="106" width="10" height="20" rx="5" fill={primary} />
      <rect x="112" y="106" width="10" height="20" rx="5" fill={primary} />
    </g>
  );
}
