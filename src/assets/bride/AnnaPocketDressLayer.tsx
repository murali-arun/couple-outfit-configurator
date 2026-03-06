import { OutfitLayerProps } from "../../types/avatar";

/**
 * Bride — Anna Pocket Dress outfit layer (casual).
 * Sleeveless A-line midi dress with scoop neckline, center seam, and side pocket.
 * Inspired by the Anna Pocket Dress — clean, minimal, solid linen-like silhouette.
 * All coordinates share viewBox="0 0 200 450".
 */
export function AnnaPocketDressLayer({
  primary,
  secondary = "#FFFFFF",
  accent = "rgba(0,0,0,0.18)",
}: OutfitLayerProps) {
  return (
    <g>
      {/* ── Bodice — fitted through torso ─────────────────────────────── */}
      <path
        d="M 78 108 Q 100 100, 122 108 L 120 202 Q 100 208, 80 202 Z"
        fill={primary}
      />

      {/* Wide shoulder / sleeveless — generous strap width */}
      <rect x="78"  y="104" width="14" height="26" rx="7" fill={primary} />
      <rect x="108" y="104" width="14" height="26" rx="7" fill={primary} />

      {/* Scoop neckline — subtle inner highlight curve */}
      <path
        d="M 87 108 Q 100 118, 113 108"
        fill="none"
        stroke={secondary}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.30"
      />

      {/* ── A-line skirt — clean flare from hips ─────────────────────── */}
      <path
        d="M 80 200 Q 100 208, 120 200 L 158 442 Q 100 450, 42 442 Z"
        fill={primary}
      />

      {/* ── Centre front seam — characteristic detail ────────────────── */}
      <line
        x1="100" y1="115"
        x2="100" y2="442"
        stroke={accent}
        strokeWidth="1"
        opacity="0.22"
      />

      {/* ── Side pocket — right side, subtle inset opening ───────────── */}
      {/* Pocket opening arc */}
      <path
        d="M 114 272 Q 121 278, 119 306"
        fill="none"
        stroke={accent}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Pocket bag outline (barely visible) */}
      <path
        d="M 114 272 Q 123 275, 123 308 Q 119 312, 115 308"
        fill="none"
        stroke={accent}
        strokeWidth="0.8"
        opacity="0.18"
      />

      {/* ── Hem — very clean, barely perceptible shadow line ─────────── */}
      <path
        d="M 42 442 Q 100 449, 158 442 L 156 438 Q 100 445, 44 438 Z"
        fill={primary}
        style={{ filter: "brightness(0.90)" }}
        opacity="0.60"
      />

      {/* ── Subtle linen body shading ────────────────────────────────── */}
      {/* Left bodice fold */}
      <path
        d="M 78 108 Q 86 118, 88 202 L 80 202 Z"
        fill="rgba(0,0,0,0.03)"
      />
      {/* Right bodice fold */}
      <path
        d="M 122 108 Q 114 118, 112 202 L 120 202 Z"
        fill="rgba(0,0,0,0.03)"
      />
      {/* Left skirt shadow */}
      <path
        d="M 80 202 Q 72 262, 52 364 Q 60 360, 68 282 L 82 202 Z"
        fill="rgba(0,0,0,0.025)"
      />
    </g>
  );
}
