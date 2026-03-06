import { SkinLayerProps } from "../../types/avatar";

/**
 * Bride skin layer — face, neck, and bare arms with improved human proportions.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SkinLayer({ skinColor }: SkinLayerProps) {
  return (
    <g>
      {/* ── Ears ─────────────────────────────────────────────────────── */}
      <ellipse cx="71" cy="63" rx="5.5" ry="7" fill={skinColor} />
      <ellipse cx="129" cy="63" rx="5.5" ry="7" fill={skinColor} />
      <ellipse cx="71" cy="63" rx="3" ry="5" fill="rgba(0,0,0,0.06)" />
      <ellipse cx="129" cy="63" rx="3" ry="5" fill="rgba(0,0,0,0.06)" />

      {/* ── Head — slightly narrower for realistic proportion ────────── */}
      <ellipse cx="100" cy="62" rx="29" ry="34" fill={skinColor} />
      {/* Subtle face contour shadows on sides */}
      <path d="M 71 56 Q 70 76, 76 94" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="8" strokeLinecap="round" />
      <path d="M 129 56 Q 130 76, 124 94" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="8" strokeLinecap="round" />

      {/* ── Neck ─────────────────────────────────────────────────────── */}
      <rect x="92" y="94" width="16" height="26" rx="7" fill={skinColor} />
      {/* Shadow under chin */}
      <ellipse cx="100" cy="97" rx="11" ry="4.5" fill="rgba(0,0,0,0.08)" />
      {/* Neck side shadows */}
      <path d="M 92 100 Q 92 116, 94 120" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="3" strokeLinecap="round" />
      <path d="M 108 100 Q 108 116, 106 120" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="3" strokeLinecap="round" />

      {/* ── Clavicle hint ────────────────────────────────────────────── */}
      <path d="M 76 118 Q 100 112, 124 118" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="2" strokeLinecap="round" />

      {/* ── Left arm — natural curve with elbow shape ────────────────── */}
      <path
        d="M 70 116 Q 56 128, 50 162 Q 46 178, 48 186 L 60 184 Q 60 166, 64 136 Q 66 124, 74 118 Z"
        fill={skinColor}
      />
      {/* Arm inner shadow */}
      <path d="M 69 116 Q 56 130, 51 164 Q 48 178, 50 184" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="5" strokeLinecap="round" />
      {/* Left hand — natural shape */}
      <path
        d="M 48 184 Q 40 182, 38 194 Q 38 206, 48 210 Q 56 208, 60 196 Q 58 186, 50 184 Z"
        fill={skinColor}
      />
      {/* Left thumb */}
      <ellipse cx="37" cy="194" rx="5" ry="7" fill={skinColor} />
      {/* Finger crease hint */}
      <path d="M 43 207 Q 48 212, 55 208" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.2" strokeLinecap="round" />

      {/* ── Right arm ────────────────────────────────────────────────── */}
      <path
        d="M 130 116 Q 144 128, 150 162 Q 154 178, 152 186 L 140 184 Q 140 166, 136 136 Q 134 124, 126 118 Z"
        fill={skinColor}
      />
      <path d="M 131 116 Q 144 130, 149 164 Q 152 178, 150 184" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="5" strokeLinecap="round" />
      {/* Right hand — natural shape */}
      <path
        d="M 152 184 Q 160 182, 162 194 Q 162 206, 152 210 Q 144 208, 140 196 Q 142 186, 150 184 Z"
        fill={skinColor}
      />
      {/* Right thumb */}
      <ellipse cx="163" cy="194" rx="5" ry="7" fill={skinColor} />
      {/* Finger crease hint */}
      <path d="M 157 207 Q 152 212, 145 208" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.2" strokeLinecap="round" />

      {/* ── Eyebrows — softly arched ─────────────────────────────────── */}
      {/* Brow shadow for depth */}
      <path d="M 80 51 Q 87 46, 95 50" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="5" strokeLinecap="round" />
      <path d="M 105 50 Q 113 46, 120 51" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="5" strokeLinecap="round" />
      {/* Brow strokes */}
      <path d="M 80 51 Q 87 46, 95 50" fill="none" stroke="#3D2510" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 105 50 Q 113 46, 120 51" fill="none" stroke="#3D2510" strokeWidth="2.2" strokeLinecap="round" />

      {/* ── Left eye — almond shape ───────────────────────────────────── */}
      <path d="M 82 62 Q 88 57, 94 62 Q 88 67, 82 62 Z" fill="white" />
      <ellipse cx="88" cy="62" rx="3.0" ry="3.5" fill="#4A3020" />
      <ellipse cx="88" cy="62" rx="1.8" ry="2.0" fill="#180C04" />
      <ellipse cx="89.5" cy="60.5" rx="1.2" ry="1.2" fill="white" />
      {/* Upper lash curve */}
      <path d="M 82 62 Q 88 57.5, 94 62" fill="none" stroke="#180C04" strokeWidth="1.8" strokeLinecap="round" />
      {/* Lower lash hint */}
      <path d="M 83 63 Q 88 66, 93 63" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" strokeLinecap="round" />

      {/* ── Right eye — almond shape ──────────────────────────────────── */}
      <path d="M 106 62 Q 112 57, 118 62 Q 112 67, 106 62 Z" fill="white" />
      <ellipse cx="112" cy="62" rx="3.0" ry="3.5" fill="#4A3020" />
      <ellipse cx="112" cy="62" rx="1.8" ry="2.0" fill="#180C04" />
      <ellipse cx="113.5" cy="60.5" rx="1.2" ry="1.2" fill="white" />
      <path d="M 106 62 Q 112 57.5, 118 62" fill="none" stroke="#180C04" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 107 63 Q 112 66, 117 63" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1" strokeLinecap="round" />

      {/* ── Nose — bridge shadow + nostril curve ─────────────────────── */}
      <path d="M 100 67 Q 97 72, 96 76" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 95 78 Q 97 81, 100 79 Q 103 81, 105 78" fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="100" cy="77" rx="4.5" ry="2.5" fill="rgba(0,0,0,0.04)" />

      {/* ── Lips — M upper lip + curved lower lip with highlight ──────── */}
      {/* Upper lip M-shape */}
      <path d="M 91 82 Q 95 79, 100 81 Q 105 79, 109 82" fill="none" stroke="#C27A7A" strokeWidth="1.8" strokeLinecap="round" />
      {/* Lower lip fill */}
      <path d="M 91 82 Q 100 89, 109 82" fill="#F0AEAE" opacity="0.55" />
      {/* Lower lip highlight */}
      <path d="M 95 85 Q 100 87, 105 85" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" />
      {/* Lower lip outline */}
      <path d="M 92 83 Q 100 88, 108 83" fill="none" stroke="#C27A7A" strokeWidth="1.5" strokeLinecap="round" />

      {/* ── Blush ────────────────────────────────────────────────────── */}
      <ellipse cx="81" cy="72" rx="9" ry="6" fill="#FFB6C1" opacity="0.36" />
      <ellipse cx="119" cy="72" rx="9" ry="6" fill="#FFB6C1" opacity="0.36" />
    </g>
  );
}
