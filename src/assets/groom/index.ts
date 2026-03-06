import React from "react";
import { OutfitLayerProps, SkinLayerProps } from "../../types/avatar";

import { TuxedoLayer } from "./TuxedoLayer";
import { ClassicSuitLayer } from "./ClassicSuitLayer";
import { SmartCasualLayer } from "./SmartCasualLayer";
import { SherwaniLayer } from "./SherwaniLayer";
import { KurtaLayer } from "./KurtaLayer";
import { SkinLayer } from "./SkinLayer";
import { HairLayer } from "./HairLayer";
import { GlassesLayer } from "./GlassesLayer";

export {
  TuxedoLayer, ClassicSuitLayer, SmartCasualLayer,
  SherwaniLayer, KurtaLayer,
  SkinLayer, HairLayer, GlassesLayer,
};

export const groomOutfitLayerMap: Record<
  string,
  React.ComponentType<OutfitLayerProps>
> = {
  "groom-wedding-tuxedo":    TuxedoLayer,
  "groom-wedding-suit":      ClassicSuitLayer,
  "groom-casual-smart":      SmartCasualLayer,
  "groom-indian-sherwani":   SherwaniLayer,
  "groom-indian-kurta":      KurtaLayer,
};

export type { OutfitLayerProps, SkinLayerProps };
