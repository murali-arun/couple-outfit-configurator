import React from "react";
import { OutfitLayerProps, SkinLayerProps } from "../../types/avatar";

import { BallGownLayer } from "./BallGownLayer";
import { FittedGownLayer } from "./FittedGownLayer";
import { SummerDressLayer } from "./SummerDressLayer";
import { LehengaLayer } from "./LehengaLayer";
import { SareeLayer } from "./SareeLayer";
import { AnnaPocketDressLayer } from "./AnnaPocketDressLayer";
import { SkinLayer } from "./SkinLayer";
import { HairLayer } from "./HairLayer";
import { GlassesLayer } from "./GlassesLayer";

export {
  BallGownLayer, FittedGownLayer, SummerDressLayer,
  LehengaLayer, SareeLayer, AnnaPocketDressLayer,
  SkinLayer, HairLayer, GlassesLayer,
};

export const brideOutfitLayerMap: Record<
  string,
  React.ComponentType<OutfitLayerProps>
> = {
  "bride-wedding-ballgown": BallGownLayer,
  "bride-wedding-fitted":   FittedGownLayer,
  "bride-casual-dress":     SummerDressLayer,
  "bride-indian-lehenga":   LehengaLayer,
  "bride-indian-saree":     SareeLayer,
  "bride-casual-anna":      AnnaPocketDressLayer,
};

export type { OutfitLayerProps, SkinLayerProps };
