export type AvatarType = "bride" | "groom";

export type OutfitCategory = "wedding" | "indian" | "casual";

export type AvatarColors = {
  primary: string;
  secondary?: string;
  accent?: string;
};

export type AvatarConfig = {
  avatarType: AvatarType;
  skinToneId: string;
  bodyTypeId: string;
  heightId: string;
  hairStyleId: string;
  hairColorId: string;
  beardStyleId: string;
  outfitCategory: OutfitCategory;
  outfitId: string;
  glasses: boolean;
  colors: AvatarColors;
};

export type CoupleConfig = {
  bride: AvatarConfig;
  groom: AvatarConfig;
  paletteId?: string;
};

export type OutfitDefinition = {
  id: string;
  avatarType: AvatarType;
  category: OutfitCategory;
  label: string;
  icon?: string;
  layers: string[];
  colorTargets: string[];
};

export type PaletteDefinition = {
  id: string;
  label: string;
  bride: AvatarColors;
  groom: AvatarColors;
};

export type SkinToneDefinition = {
  id: string;
  label: string;
  color: string;
};

export type BodyTypeDefinition = {
  id: string;
  label: string;
};

export type HeightDefinition = {
  id: string;
  label: string;
  brideNote: string;
  groomNote: string;
};

/** Props accepted by every SVG outfit layer component. */
export type OutfitLayerProps = {
  primary: string;
  secondary?: string;
  accent?: string;
};

/** Props accepted by skin layer components. */
export type SkinLayerProps = {
  skinColor: string;
  beardStyleId?: string;
  hairColor?: string;
};

/** Props accepted by hair layer components. */
export type HairLayerProps = {
  hairStyleId: string;
  hairColor: string;
};

export type HairStyleDefinition = {
  id: string;
  label: string;
};

export type HairColorDefinition = {
  id: string;
  label: string;
  color: string;
};

export type BeardStyleDefinition = {
  id: string;
  label: string;
};
