import { HairLayerProps } from "../../types/avatar";

/**
 * Bride hair layer — 3 styles: updo, short (bob), long straight.
 * All coordinates share viewBox="0 0 200 450".
 */
export function HairLayer({ hairStyleId, hairColor }: HairLayerProps) {
  if (hairStyleId === "short") {
    return (
      <g>
        {/* Main cap */}
        <path
          d="M 71 68 Q 68 48, 74 34 Q 82 18, 100 16 Q 118 18, 126 34 Q 132 48, 129 68 Q 118 42, 100 40 Q 82 42, 71 68 Z"
          fill={hairColor}
        />
        {/* Volume mid-tone */}
        <path
          d="M 78 50 Q 86 30, 100 26 Q 114 30, 122 50 Q 110 36, 100 34 Q 90 36, 78 50 Z"
          fill={hairColor}
          opacity="0.6"
        />
        {/* Crown highlight */}
        <path d="M 84 34 Q 100 28, 116 34 Q 100 30, 84 34 Z" fill="white" opacity="0.15" />
        {/* Left side — bob length, down to ear */}
        <path
          d="M 71 68 Q 60 80, 56 96 Q 60 88, 66 76 Z"
          fill={hairColor}
        />
        {/* Right side */}
        <path
          d="M 129 68 Q 140 80, 144 96 Q 140 88, 134 76 Z"
          fill={hairColor}
        />
        {/* Clean bob hem line */}
        <path
          d="M 56 96 Q 78 102, 100 100 Q 122 102, 144 96"
          fill="none"
          stroke={hairColor}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Wisp */}
        <path d="M 72 46 Q 66 36, 68 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M 128 46 Q 134 36, 132 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  }

  if (hairStyleId === "long-straight") {
    return (
      <g>
        {/* Main cap */}
        <path
          d="M 71 70 Q 68 48, 74 34 Q 82 18, 100 16 Q 118 18, 126 34 Q 132 48, 129 70 Q 118 42, 100 40 Q 82 42, 71 70 Z"
          fill={hairColor}
        />
        {/* Volume layer */}
        <path
          d="M 78 50 Q 86 30, 100 26 Q 114 30, 122 50 Q 110 36, 100 34 Q 90 36, 78 50 Z"
          fill={hairColor}
          opacity="0.6"
        />
        {/* Crown highlight */}
        <path d="M 84 34 Q 100 28, 116 34 Q 100 30, 84 34 Z" fill="white" opacity="0.15" />
        {/* Left side — long, flows over shoulder */}
        <path
          d="M 71 70 Q 56 104, 46 174 Q 40 242, 42 310 Q 50 240, 56 170 Q 62 106, 72 72 Z"
          fill={hairColor}
        />
        {/* Left inner strand (lighter layer) */}
        <path
          d="M 70 72 Q 58 108, 52 180 Q 48 248, 50 316 Q 56 248, 60 178 Q 66 110, 72 74 Z"
          fill={hairColor}
          opacity="0.45"
        />
        {/* Right side */}
        <path
          d="M 129 70 Q 144 104, 154 174 Q 160 242, 158 310 Q 150 240, 144 170 Q 138 106, 128 72 Z"
          fill={hairColor}
        />
        {/* Right inner strand */}
        <path
          d="M 130 72 Q 142 108, 148 180 Q 152 248, 150 316 Q 144 248, 140 178 Q 134 110, 128 74 Z"
          fill={hairColor}
          opacity="0.45"
        />
        {/* Flyaways */}
        <path d="M 72 46 Q 66 36, 68 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
        <path d="M 128 46 Q 134 36, 132 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  }

  // Default: updo
  return (
    <g>
      {/* Main cap */}
      <path
        d="M 71 70 Q 68 50, 72 36 Q 80 20, 100 18 Q 120 20, 128 36 Q 132 50, 129 70 Q 118 42, 100 40 Q 82 42, 71 70 Z"
        fill={hairColor}
      />
      {/* Volume layer */}
      <path
        d="M 76 52 Q 84 30, 100 26 Q 116 30, 124 52 Q 112 36, 100 34 Q 88 36, 76 52 Z"
        fill={hairColor}
        opacity="0.6"
      />
      {/* Crown highlight */}
      <path d="M 82 36 Q 100 30, 118 36 Q 106 32, 100 31 Q 94 32, 82 36 Z" fill="white" opacity="0.15" />
      {/* Left side strand */}
      <path
        d="M 71 70 Q 60 86, 58 120 Q 56 142, 60 160 Q 64 122, 66 96 Q 68 80, 74 68 Z"
        fill={hairColor}
      />
      <path d="M 68 72 Q 58 96, 57 132 Q 61 108, 65 86 Z" fill={hairColor} opacity="0.45" />
      {/* Right side strand */}
      <path
        d="M 129 70 Q 140 86, 142 120 Q 144 142, 140 160 Q 136 122, 134 96 Q 132 80, 126 68 Z"
        fill={hairColor}
      />
      <path d="M 132 72 Q 142 96, 143 132 Q 139 108, 135 86 Z" fill={hairColor} opacity="0.45" />
      {/* Bun */}
      <ellipse cx="100" cy="22" rx="16" ry="13" fill={hairColor} />
      <path
        d="M 84 22 Q 90 14, 100 13 Q 110 14, 116 22 Q 110 18, 100 17 Q 90 18, 84 22 Z"
        fill={hairColor}
        opacity="0.6"
      />
      <ellipse cx="97" cy="18" rx="7" ry="5" fill="white" opacity="0.14" />
      {/* Flyaways */}
      <path d="M 72 46 Q 64 36, 68 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <path d="M 128 46 Q 136 36, 132 28" fill="none" stroke={hairColor} strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    </g>
  );
}
