import { OutfitDefinition } from "../types/avatar";

export const outfits: OutfitDefinition[] = [
  // ── Bride ──────────────────────────────────────────────────────────────
  {
    id: "bride-wedding-ballgown",
    avatarType: "bride",
    category: "wedding",
    label: "Ball Gown",
    icon: "🛍️",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["gown_primary", "gown_secondary"],
  },
  {
    id: "bride-wedding-fitted",
    avatarType: "bride",
    category: "wedding",
    label: "Fitted Gown",
    icon: "🥻",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["gown_primary", "gown_accent"],
  },
  {
    id: "bride-casual-dress",
    avatarType: "bride",
    category: "casual",
    label: "Summer Dress",
    icon: "👗",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["dress_primary", "dress_secondary"],
  },

  // ── Groom ──────────────────────────────────────────────────────────────
  {
    id: "groom-wedding-tuxedo",
    avatarType: "groom",
    category: "wedding",
    label: "Tuxedo",
    icon: "🎩",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["suit_primary", "suit_secondary", "tie_accent"],
  },
  {
    id: "groom-wedding-suit",
    avatarType: "groom",
    category: "wedding",
    label: "Classic Suit",
    icon: "👔",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["suit_primary", "tie_accent"],
  },
  {
    id: "groom-casual-smart",
    avatarType: "groom",
    category: "casual",
    label: "Smart Casual",
    icon: "👕",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["top_primary", "bottom_primary"],
  },

  // ── Bride Indian ───────────────────────────────────────────────────────
  {
    id: "bride-indian-lehenga",
    avatarType: "bride",
    category: "indian",
    label: "Lehenga",
    icon: "🌺",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["blouse_primary", "skirt_primary", "dupatta_secondary", "border_accent"],
  },
  {
    id: "bride-indian-saree",
    avatarType: "bride",
    category: "indian",
    label: "Saree",
    icon: "🥻",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["blouse_primary", "drape_primary", "pallu_secondary", "border_accent"],
  },

  // ── Bride Casual (Anna Pocket Dress) ───────────────────────────────────
  {
    id: "bride-casual-anna",
    avatarType: "bride",
    category: "casual",
    label: "Anna Dress",
    icon: "👗",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["dress_primary"],
  },

  // ── Groom Indian ───────────────────────────────────────────────────────
  {
    id: "groom-indian-sherwani",
    avatarType: "groom",
    category: "indian",
    label: "Sherwani",
    icon: "🧣",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["coat_primary", "churidar_secondary", "embroidery_accent"],
  },
  {
    id: "groom-indian-kurta",
    avatarType: "groom",
    category: "indian",
    label: "Kurta",
    icon: "🧥",
    layers: ["outfit", "skin", "hair"],
    colorTargets: ["kurta_primary", "pajama_secondary", "trim_accent"],
  },
];
