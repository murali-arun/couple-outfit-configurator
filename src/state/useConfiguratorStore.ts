import { create } from "zustand";
import { AvatarType, AvatarConfig, AvatarColors, CoupleConfig } from "../types/avatar";
import { defaultCoupleConfig } from "../config/defaults";
import { palettes } from "../config/palettes";

type ConfiguratorStore = {
  couple: CoupleConfig;
  updateAvatar: (avatarType: AvatarType, updates: Partial<AvatarConfig>) => void;
  applyPalette: (paletteId: string) => void;
  overrideColor: (avatarType: AvatarType, colors: Partial<AvatarColors>) => void;
  reset: () => void;
};

export const useConfiguratorStore = create<ConfiguratorStore>((set) => ({
  couple: defaultCoupleConfig,

  updateAvatar: (avatarType, updates) =>
    set((state) => ({
      couple: {
        ...state.couple,
        [avatarType]: {
          ...state.couple[avatarType],
          ...updates,
        },
      },
    })),

  applyPalette: (paletteId) =>
    set((state) => {
      const palette = palettes.find((p) => p.id === paletteId);
      if (!palette) return state;
      return {
        couple: {
          ...state.couple,
          paletteId,
          bride: { ...state.couple.bride, colors: palette.bride },
          groom: { ...state.couple.groom, colors: palette.groom },
        },
      };
    }),

  overrideColor: (avatarType, colors) =>
    set((state) => ({
      couple: {
        ...state.couple,
        paletteId: undefined,
        [avatarType]: {
          ...state.couple[avatarType],
          colors: { ...state.couple[avatarType].colors, ...colors },
        },
      },
    })),

  reset: () => set(() => ({ couple: defaultCoupleConfig })),
}));
