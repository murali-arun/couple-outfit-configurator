import { SkinLayerProps } from "../../types/avatar";

/**
 * Groom skin layer — face, neck, hands, and beard rendering.
 * All coordinates share viewBox="0 0 200 450".
 */
export function SkinLayer({ skinColor, beardStyleId = "clean", hairColor = "#3D2512" }: SkinLayerProps) {
  return (
    <g>
      {/* ── Ears ─────────────────────────────────────────────────────── */}
      <ellipse cx="71" cy="62" rx="5.5" ry="7" fill={skinColor} />
      <ellipse cx="129" cy="62" rx="5.5" ry="7" fill={skinColor} />
      <ellipse cx="71" cy="62" rx="3" ry="5" fill="rgba(0,0,0,0.07)" />
      <ellipse cx="129" cy="62" rx="3" ry="5" fill="rgba(0,0,0,0.07)" />

      {/* ── Head — slightly more angular jaw than bride ───────────────── */}
      <ellipse cx="100" cy="62" rx="28" ry="34" fill={skinColor} />
      {/* Jaw shadow for masculine definition */}
      <path
        d="M 74 80 Q 72 90, 80 96 Q 90 102, 100 102 Q 110 102, 120 96 Q 128 90, 126 80"
        fill="none"
        stroke="rgba(0,0,0,0.07)"
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Face contour shadows */}
      <path d="M 72 54 Q 70 74, 76 94" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="7" strokeLinecap="round" />
      <path d="M 128 54 Q 130 74, 124 94" fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="7" strokeLinecap="round" />

      {/* ── Neck ─────────────────────────────────────────────────────── */}
      <rect x="92" y="94" width="16" height="30" rx="6" fill={skinColor} />
      {/* Shadow under chin */}
      <ellipse cx="100" cy="96" rx="12" ry="4.5" fill="rgba(0,0,0,0.09)" />
      {/* Neck side shadows */}
      <path d="M 92 99 Q 92 114, 94 118" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="3" strokeLinecap="round" />
      <path d="M 108 99 Q 108 114, 106 118" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="3" strokeLinecap="round" />

      {/* ── Hands — natural shape with thumb hint ────────────────────── */}
      {/* Left hand */}
      <path
        d="M 44 278 Q 38 278, 36 288 Q 36 298, 44 302 Q 54 302, 58 292 Q 56 280, 48 278 Z"
        fill={skinColor}
      />
      {/* Left thumb */}
      <ellipse cx="35" cy="287" rx="5" ry="7" fill={skinColor} />
      {/* Left knuckle line */}
      <path d="M 41 299 Q 46 304, 54 300" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.2" strokeLinecap="round" />

      {/* Right hand */}
      <path
        d="M 156 278 Q 162 278, 164 288 Q 164 298, 156 302 Q 146 302, 142 292 Q 144 280, 152 278 Z"
        fill={skinColor}
      />
      {/* Right thumb */}
      <ellipse cx="165" cy="287" rx="5" ry="7" fill={skinColor} />
      {/* Right knuckle line */}
      <path d="M 159 299 Q 154 304, 146 300" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1.2" strokeLinecap="round" />

      {/* ── Face features ────────────────────────────────────────────── */}

      {/* Eyebrows — stronger, slightly straighter for masculine look */}
      <path d="M 80 51 Q 87 48, 95 50" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="6" strokeLinecap="round" />
      <path d="M 105 50 Q 113 48, 120 51" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="6" strokeLinecap="round" />
      <path d="M 80 51 Q 87 48, 95 50" fill="none" stroke="#2C1B0E" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 105 50 Q 113 48, 120 51" fill="none" stroke="#2C1B0E" strokeWidth="2.5" strokeLinecap="round" />

      {/* Left eye — almond shape */}
      <path d="M 82 61 Q 88 56, 94 61 Q 88 66, 82 61 Z" fill="white" />
      <ellipse cx="88" cy="61" rx="3.0" ry="3.5" fill="#2C1B0E" />
      <ellipse cx="88" cy="61" rx="1.8" ry="2.0" fill="#100804" />
      <ellipse cx="89.5" cy="59.5" rx="1.2" ry="1.2" fill="white" />
      {/* Upper lash line */}
      <path d="M 82 61 Q 88 56.5, 94 61" fill="none" stroke="#100804" strokeWidth="1.8" strokeLinecap="round" />

      {/* Right eye — almond shape */}
      <path d="M 106 61 Q 112 56, 118 61 Q 112 66, 106 61 Z" fill="white" />
      <ellipse cx="112" cy="61" rx="3.0" ry="3.5" fill="#2C1B0E" />
      <ellipse cx="112" cy="61" rx="1.8" ry="2.0" fill="#100804" />
      <ellipse cx="113.5" cy="59.5" rx="1.2" ry="1.2" fill="white" />
      <path d="M 106 61 Q 112 56.5, 118 61" fill="none" stroke="#100804" strokeWidth="1.8" strokeLinecap="round" />

      {/* Nose — bridge shadow + nostrils */}
      <path d="M 100 66 Q 97 72, 96 76" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 95 78 Q 97 80, 100 79 Q 103 80, 105 78" fill="none" stroke="rgba(0,0,0,0.13)" strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="100" cy="77" rx="5" ry="3" fill="rgba(0,0,0,0.05)" />

      {/* Mouth — confident neutral expression */}
      <path d="M 92 82 Q 100 85, 108 82" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="1.6" strokeLinecap="round" />
      {/* Lower lip hint */}
      <path d="M 94 83 Q 100 86, 106 83" fill="rgba(0,0,0,0.04)" />

      {/* Subtle stubble area */}
      <ellipse cx="100" cy="84" rx="17" ry="9" fill="rgba(0,0,0,0.04)" />

      {/* ── Beard ────────────────────────────────────────────────────── */}
      {beardStyleId === "stubble" && (
        <>
          <ellipse cx="100" cy="83" rx="22" ry="13" fill={hairColor} opacity="0.30" />
          <ellipse cx="100" cy="90" rx="18" ry="8" fill={hairColor} opacity="0.22" />
        </>
      )}
      {beardStyleId === "full-beard" && (
        <>
          {/* Mustache */}
          <path
            d="M 87 79 Q 93 82, 100 81 Q 107 82, 113 79 Q 107 77, 100 78 Q 93 77, 87 79 Z"
            fill={hairColor}
            opacity="0.92"
          />
          {/* Main beard — cheeks + chin */}
          <path
            d="M 73 78 Q 69 90, 74 98 Q 80 108, 100 111 Q 120 108, 126 98 Q 131 90, 127 78 Q 117 90, 100 92 Q 83 90, 73 78 Z"
            fill={hairColor}
            opacity="0.92"
          />
          {/* Beard texture highlight */}
          <path
            d="M 80 90 Q 90 97, 100 98 Q 110 97, 120 90"
            fill="none"
            stroke="rgba(255,255,255,0.10)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Beard edge softening */}
          <path
            d="M 73 78 Q 69 90, 74 98"
            fill="none"
            stroke={hairColor}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
          <path
            d="M 127 78 Q 131 90, 126 98"
            fill="none"
            stroke={hairColor}
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.5"
          />
        </>
      )}
    </g>
  );
}
