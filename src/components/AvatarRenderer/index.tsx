import { AvatarConfig } from "../../types/avatar";
import {
  skinTones,
  heightScales,
  brideBodyScales,
  groomBodyScales,
  hairColors,
} from "../../config/avatarOptions";

import {
  brideOutfitLayerMap,
  SkinLayer as BrideSkinLayer,
  HairLayer as BrideHairLayer,
  GlassesLayer as BrideGlassesLayer,
} from "../../assets/bride";

import {
  groomOutfitLayerMap,
  SkinLayer as GroomSkinLayer,
  HairLayer as GroomHairLayer,
  GlassesLayer as GroomGlassesLayer,
} from "../../assets/groom";

type Props = {
  config: AvatarConfig;
  label: string;
};

export function AvatarRenderer({ config, label }: Props) {
  const isBride = config.avatarType === "bride";

  const OutfitLayer = isBride
    ? brideOutfitLayerMap[config.outfitId]
    : groomOutfitLayerMap[config.outfitId];

  const SkinLayerComponent = isBride ? BrideSkinLayer : GroomSkinLayer;
  const HairLayerComponent = isBride ? BrideHairLayer : GroomHairLayer;
  const GlassesLayerComponent = isBride ? BrideGlassesLayer : GroomGlassesLayer;

  const skinColor =
    skinTones.find((s) => s.id === config.skinToneId)?.color ?? "#FDDCB5";

  const hairColor =
    hairColors.find((h) => h.id === config.hairColorId)?.color ?? "#3D2512";

  const heightScale = heightScales[config.heightId] ?? 1.0;
  const bodyScale = (isBride ? brideBodyScales : groomBodyScales)[config.bodyTypeId] ?? 1.0;
  // Scales around bottom-center (100, 450) so feet stay grounded
  const svgTransform = `translate(100,450) scale(${bodyScale},${heightScale}) translate(-100,-450)`;

  const { primary, secondary, accent } = config.colors;

  return (
    <div className="flex flex-col items-center gap-3">
      <span className="text-sm font-semibold tracking-widest uppercase text-stone-400 letter-spacing-widest">
        {label}
      </span>

      <div
        className="relative rounded-2xl overflow-hidden shadow-lg"
        style={{
          width: 200,
          height: 450,
          background: "linear-gradient(180deg, #FBF7F2 0%, #F0EAE2 65%, #E5D8CC 100%)",
        }}
      >
        {OutfitLayer ? (
          <svg
            viewBox="0 0 200 450"
            width="200"
            height="450"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ground shadow */}
            <ellipse cx="100" cy="446" rx="68" ry="7" fill="rgba(0,0,0,0.10)" />
            <g transform={svgTransform}>
              {/* Layer 1 — Outfit */}
              <OutfitLayer primary={primary} secondary={secondary} accent={accent} />

              {/* Layer 2 — Skin */}
              <SkinLayerComponent
                skinColor={skinColor}
                beardStyleId={isBride ? undefined : config.beardStyleId}
                hairColor={hairColor}
              />

              {/* Layer 3 — Hair */}
              <HairLayerComponent hairStyleId={config.hairStyleId} hairColor={hairColor} />

              {/* Layer 4 — Glasses (conditional) */}
              {config.glasses && <GlassesLayerComponent />}
            </g>
          </svg>
        ) : (
          <div className="flex items-center justify-center h-full text-stone-400 text-xs px-4 text-center">
            Unknown outfit: {config.outfitId}
          </div>
        )}
      </div>
    </div>
  );
}
