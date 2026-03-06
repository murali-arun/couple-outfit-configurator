import { BodyTypeDefinition, HeightDefinition, SkinToneDefinition, HairStyleDefinition, HairColorDefinition, BeardStyleDefinition } from "../types/avatar";

export const skinTones: SkinToneDefinition[] = [
  { id: "light", label: "Light", color: "#FDDCB5" },
  { id: "medium", label: "Medium", color: "#D4956A" },
  { id: "dark", label: "Dark", color: "#8D5524" },
];

export const brideBodyTypes: BodyTypeDefinition[] = [
  { id: "petite", label: "Petite" },
  { id: "slim", label: "Slim" },
  { id: "average", label: "Average" },
  { id: "curvy", label: "Curvy" },
  { id: "plus", label: "Plus Size" },
];

export const groomBodyTypes: BodyTypeDefinition[] = [
  { id: "lean", label: "Lean" },
  { id: "slim", label: "Slim" },
  { id: "average", label: "Average" },
  { id: "athletic", label: "Athletic" },
  { id: "stocky", label: "Stocky" },
];

export const heights: HeightDefinition[] = [
  { id: "short",     label: "Short",     brideNote: "~5'1\"" , groomNote: "~5'7\"" },
  { id: "average",   label: "Average",   brideNote: "~5'5\"" , groomNote: "~5'10\"" },
  { id: "tall",      label: "Tall",      brideNote: "~5'8\"" , groomNote: "~6'1\"" },
  { id: "very-tall", label: "Very Tall", brideNote: "~5'11\"" , groomNote: "~6'4\"" },
];

/** scaleY applied to the avatar SVG based on selected height */
export const heightScales: Record<string, number> = {
  "short":     0.88,
  "average":   1.00,
  "tall":      1.10,
  "very-tall": 1.18,
};

/** scaleX applied to the avatar SVG based on body type */
export const brideBodyScales: Record<string, number> = {
  "petite":  0.88,
  "slim":    0.93,
  "average": 1.00,
  "curvy":   1.08,
  "plus":    1.16,
};

export const groomBodyScales: Record<string, number> = {
  "lean":     0.88,
  "slim":     0.93,
  "average":  1.00,
  "athletic": 1.08,
  "stocky":   1.16,
};

export const brideHairStyles: HairStyleDefinition[] = [
  { id: "updo",          label: "Updo" },
  { id: "short",         label: "Short" },
  { id: "long-straight", label: "Long Straight" },
];

export const groomHairStyles: HairStyleDefinition[] = [
  { id: "bald",    label: "Bald" },
  { id: "buzz-1",  label: "Trim 1" },
  { id: "buzz-2",  label: "Trim 2" },
  { id: "buzz-3",  label: "Trim 3" },
  { id: "buzz-4",  label: "Trim 4" },
  { id: "pointed", label: "Pointed" },
];

export const hairColors: HairColorDefinition[] = [
  { id: "black",       label: "Black",       color: "#1A0F08" },
  { id: "dark-brown",  label: "Dark Brown",  color: "#3D2512" },
  { id: "light-brown", label: "Brown",       color: "#7B5028" },
  { id: "blonde",      label: "Blonde",      color: "#C8963E" },
  { id: "auburn",      label: "Auburn",      color: "#8B3A1A" },
  { id: "silver",      label: "Silver",      color: "#9B9B9B" },
];

export const beardStyles: BeardStyleDefinition[] = [
  { id: "clean",      label: "Clean" },
  { id: "stubble",    label: "Stubble" },
  { id: "full-beard", label: "Full Beard" },
];
