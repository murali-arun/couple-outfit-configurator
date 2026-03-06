import { CoupleConfig } from "../types/avatar";

export const defaultCoupleConfig: CoupleConfig = {
  bride: {
    avatarType: "bride",
    skinToneId: "light",
    bodyTypeId: "slim",
    heightId: "average",
    hairStyleId: "updo",
    hairColorId: "dark-brown",
    beardStyleId: "clean",
    outfitCategory: "wedding",
    outfitId: "bride-wedding-ballgown",
    glasses: false,
    colors: {
      primary: "#FFFFFF",
      secondary: "#F5F0EB",
      accent: "#C9A96E",
    },
  },
  groom: {
    avatarType: "groom",
    skinToneId: "light",
    bodyTypeId: "slim",
    heightId: "average",
    hairStyleId: "buzz-3",
    hairColorId: "dark-brown",
    beardStyleId: "clean",
    outfitCategory: "wedding",
    outfitId: "groom-wedding-tuxedo",
    glasses: false,
    colors: {
      primary: "#1A1A2E",
      secondary: "#2C2C4A",
      accent: "#C9A96E",
    },
  },
  paletteId: "classic-white",
};
