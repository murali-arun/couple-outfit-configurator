import { PaletteDefinition } from "../../types/avatar";
import { palettes } from "../../config/palettes";
import { useConfiguratorStore } from "../../state/useConfiguratorStore";

function PaletteCard({ palette, isActive }: { palette: PaletteDefinition; isActive: boolean }) {
  const applyPalette = useConfiguratorStore((s) => s.applyPalette);

  return (
    <button
      onClick={() => applyPalette(palette.id)}
      title={palette.label}
      aria-pressed={isActive}
      className={`
        relative flex flex-col items-center gap-1.5 p-2 rounded-xl border-[3px] transition-all
        ${isActive
          ? "border-rose-500 bg-rose-50 shadow-lg scale-105"
          : "border-transparent bg-white hover:border-stone-300 hover:bg-stone-50 hover:scale-105 shadow-sm"
        }
      `}
    >
      {/* Active check badge */}
      {isActive && (
        <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-rose-500 text-white shadow">
          <svg viewBox="0 0 12 12" width="10" height="10" fill="none" aria-hidden="true">
            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      )}

      {/* Color swatches */}
      <div className="flex gap-0.5">
        <span
          className="block w-5 h-8 rounded-l-full border border-stone-200"
          style={{ backgroundColor: palette.bride.primary }}
          aria-hidden="true"
        />
        <span
          className="block w-5 h-8 border-r border-stone-200"
          style={{ backgroundColor: palette.bride.secondary ?? palette.bride.primary }}
          aria-hidden="true"
        />
        <span
          className="block w-5 h-8 border-r border-stone-200"
          style={{ backgroundColor: palette.groom.primary }}
          aria-hidden="true"
        />
        <span
          className="block w-5 h-8 rounded-r-full border border-stone-200"
          style={{ backgroundColor: palette.groom.secondary ?? palette.groom.primary }}
          aria-hidden="true"
        />
      </div>
      <span
        className={`text-[10px] font-semibold leading-tight text-center max-w-[64px] ${
          isActive ? "text-rose-600" : "text-stone-500"
        }`}
      >
        {palette.label}
      </span>
    </button>
  );
}

function CustomChip() {
  return (
    <div className="flex flex-col items-center gap-1.5 p-2 rounded-xl border-[3px] border-dashed border-stone-300 bg-stone-50 shadow-sm">
      {/* Gradient swatch to represent custom colors */}
      <div
        className="w-[82px] h-8 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, #e2c9ff 0%, #ffd6e0 50%, #ffd8a8 100%)",
        }}
        aria-hidden="true"
      />
      <span className="text-[10px] font-semibold text-stone-400 leading-tight text-center">
        Custom
      </span>
    </div>
  );
}

export function PalettePicker() {
  const paletteId = useConfiguratorStore((s) => s.couple.paletteId);
  const isCustom = paletteId === undefined;

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-stone-400">
        Couple Palette
      </h3>
      <div className="flex flex-wrap gap-2 items-start">
        {isCustom && <CustomChip />}
        {palettes.map((palette) => (
          <PaletteCard
            key={palette.id}
            palette={palette}
            isActive={palette.id === paletteId}
          />
        ))}
      </div>
    </div>
  );
}
