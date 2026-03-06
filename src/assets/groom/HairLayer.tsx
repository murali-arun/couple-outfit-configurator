import { HairLayerProps } from "../../types/avatar";

/**
 * Groom hair layer — 6 styles: bald, trim 1–4, pointed.
 * All coordinates share viewBox="0 0 200 450".
 */
export function HairLayer({ hairStyleId, hairColor }: HairLayerProps) {
  if (hairStyleId === "bald") {
    // Subtle head shine only
    return (
      <g>
        <ellipse cx="100" cy="40" rx="20" ry="14" fill="rgba(255,255,255,0.08)" />
      </g>
    );
  }

  if (hairStyleId === "pointed") {
    return (
      <g>
        {/* Base cap */}
        <path
          d="M 74 62 Q 72 48, 76 36 Q 84 18, 100 16 Q 116 18, 124 36 Q 128 48, 126 62 Q 116 44, 100 42 Q 84 44, 74 62 Z"
          fill={hairColor}
        />
        {/* Volume layer */}
        <path
          d="M 80 48 Q 88 30, 100 26 Q 112 30, 120 48 Q 110 36, 100 34 Q 90 36, 80 48 Z"
          fill={hairColor}
          opacity="0.6"
        />
        {/* Left spike */}
        <path d="M 83 28 Q 80 16, 84 6 Q 88 16, 91 26 Z" fill={hairColor} />
        {/* Center-left spike */}
        <path d="M 91 24 Q 90 12, 94 4 Q 98 14, 96 22 Z" fill={hairColor} />
        {/* Center spike */}
        <path d="M 97 22 Q 97 8, 100 2 Q 103 8, 103 22 Z" fill={hairColor} />
        {/* Center-right spike */}
        <path d="M 104 24 Q 106 14, 110 4 Q 114 12, 111 24 Z" fill={hairColor} />
        {/* Right spike */}
        <path d="M 109 28 Q 112 16, 116 6 Q 120 16, 117 26 Z" fill={hairColor} />
        {/* Highlight across spikes */}
        <path
          d="M 88 20 Q 94 14, 100 12 Q 106 14, 112 20"
          fill="none"
          stroke={hairColor}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />
        {/* Sideburns */}
        <path d="M 74 62 Q 69 78, 69 94 Q 71 82, 75 70 Z" fill={hairColor} />
        <path d="M 126 62 Q 131 78, 131 94 Q 129 82, 125 70 Z" fill={hairColor} />
      </g>
    );
  }

  // Buzz cuts — progressive coverage
  const buzzConfig: Record<string, { cap: string; opacity: number }> = {
    "buzz-1": {
      cap: "M 77 60 Q 75 50, 79 40 Q 86 22, 100 20 Q 114 22, 121 40 Q 125 50, 123 60 Q 114 46, 100 44 Q 86 46, 77 60 Z",
      opacity: 0.45,
    },
    "buzz-2": {
      cap: "M 75 62 Q 73 48, 77 36 Q 85 19, 100 17 Q 115 19, 123 36 Q 127 48, 125 62 Q 115 44, 100 42 Q 85 44, 75 62 Z",
      opacity: 0.7,
    },
    "buzz-3": {
      cap: "M 72 66 Q 70 44, 76 32 Q 84 16, 100 14 Q 116 16, 124 32 Q 130 44, 128 66 Q 118 44, 100 42 Q 82 44, 72 66 Z",
      opacity: 1.0,
    },
    "buzz-4": {
      cap: "M 71 68 Q 69 42, 74 30 Q 82 14, 100 12 Q 118 14, 126 30 Q 131 42, 129 68 Q 118 44, 100 42 Q 82 44, 71 68 Z",
      opacity: 1.0,
    },
  };

  const cfg = buzzConfig[hairStyleId] ?? buzzConfig["buzz-3"];

  return (
    <g opacity={cfg.opacity}>
      {/* Main cap */}
      <path d={cfg.cap} fill={hairColor} />
      {/* Crown highlight */}
      <path
        d="M 86 34 Q 100 28, 114 34 Q 100 30, 86 34 Z"
        fill="white"
        opacity="0.18"
      />
      {/* Left sideburn */}
      <path d="M 72 66 Q 68 80, 68 94 Q 70 82, 74 72 Z" fill={hairColor} />
      {/* Right sideburn */}
      <path d="M 128 66 Q 132 80, 132 94 Q 130 82, 126 72 Z" fill={hairColor} />
    </g>
  );
}
