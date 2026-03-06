import { PaletteDefinition } from "../types/avatar";

export const palettes: PaletteDefinition[] = [
  {
    id: "classic-white",
    label: "Classic White",
    bride: { primary: "#FFFFFF", secondary: "#F5F0EB", accent: "#C9A96E" },
    groom: { primary: "#1A1A2E", secondary: "#2C2C4A", accent: "#C9A96E" },
  },
  {
    id: "blush-rose",
    label: "Blush & Rose",
    bride: { primary: "#F4B8C8", secondary: "#FDEEF2", accent: "#B76E79" },
    groom: { primary: "#5C3D4E", secondary: "#7A5468", accent: "#F4B8C8" },
  },
  {
    id: "sage-garden",
    label: "Sage Garden",
    bride: { primary: "#B7CDB3", secondary: "#EBF2E8", accent: "#8D6E63" },
    groom: { primary: "#3D5A3E", secondary: "#5C7A5D", accent: "#B7CDB3" },
  },
  {
    id: "midnight-blue",
    label: "Midnight Blue",
    bride: { primary: "#E8EAF6", secondary: "#FFFFFF", accent: "#3949AB" },
    groom: { primary: "#1A237E", secondary: "#283593", accent: "#E8EAF6" },
  },
  {
    id: "golden-hour",
    label: "Golden Hour",
    bride: { primary: "#FFF8E1", secondary: "#FFFFFF", accent: "#FFB300" },
    groom: { primary: "#4E342E", secondary: "#6D4C41", accent: "#FFB300" },
  },
];
