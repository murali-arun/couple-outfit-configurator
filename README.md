# Couple Outfit Configurator — POC

A browser-based 2D side-by-side bride and groom outfit configurator. Built as a proof-of-concept to validate layered SVG avatar rendering, outfit switching, and coordinated color palette application.

---

## Tech Stack

- React 18 + TypeScript
- Tailwind CSS
- Zustand (state management)
- Vite (build tool)
- Layered SVG avatars

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

## Project Structure

```
src/
  components/
    AvatarRenderer/   # Stacks SVG layers into the final avatar
    ControlPanel/     # Per-avatar skin, body type, outfit, glasses controls
    PalettePicker/    # Curated couple palette selector
    OutfitSelector/   # Outfit category + outfit variant picker
  config/
    outfits.ts        # Outfit definitions (layers, color targets)
    palettes.ts       # Curated couple palette definitions
    avatarOptions.ts  # Skin tones, body types
    defaults.ts       # Default couple configuration
  assets/
    bride/            # Bride SVG layer components
    groom/            # Groom SVG layer components
  types/
    avatar.ts         # Core TypeScript types (AvatarConfig, CoupleConfig, etc.)
  state/
    useConfiguratorStore.ts  # Zustand store
  pages/
    Home.tsx          # Main single-page layout
```

## Adding New Outfits

1. Create a new layer component in `src/assets/bride/` or `src/assets/groom/`
2. Register it in the corresponding `index.ts` `outfitLayerMap`
3. Add an `OutfitDefinition` entry in `src/config/outfits.ts`

## Adding New Palettes

Add a `PaletteDefinition` entry to `src/config/palettes.ts`. No code changes required elsewhere.

## Asset Guidelines

All SVG layer components share the same `viewBox="0 0 200 450"` coordinate space so they stack without positional offsets. Each layer exports a React component returning SVG elements (not a full `<svg>` tag). The `AvatarRenderer` wraps all layers in one root `<svg>`.

## POC Scope

See `PRD.md` for the full product requirements. The POC covers:

- Side-by-side bride and groom rendering
- Skin tone, body type, outfit, and glasses configuration
- Curated couple palette application
- Manual primary color override per avatar
- Reset to defaults

Out of scope: backend, accounts, AI, 3D, shopping integration.
