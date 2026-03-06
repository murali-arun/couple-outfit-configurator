import { AvatarType, OutfitCategory } from "../../types/avatar";
import { outfits } from "../../config/outfits";
import { useConfiguratorStore } from "../../state/useConfiguratorStore";

type Props = {
  avatarType: AvatarType;
};

export function OutfitSelector({ avatarType }: Props) {
  const config = useConfiguratorStore((s) => s.couple[avatarType]);
  const updateAvatar = useConfiguratorStore((s) => s.updateAvatar);

  const availableOutfits = outfits.filter(
    (o) => o.avatarType === avatarType && o.category === config.outfitCategory
  );

  function handleCategoryChange(category: OutfitCategory) {
    const firstMatch = outfits.find(
      (o) => o.avatarType === avatarType && o.category === category
    );
    updateAvatar(avatarType, {
      outfitCategory: category,
      outfitId: firstMatch?.id ?? config.outfitId,
    });
  }

  const categoryLabels: Record<OutfitCategory, string> = {
    wedding: "Western",
    indian:  "Indian",
    casual:  "Casual",
  };

  return (
    <div className="flex flex-col gap-3">
      {/* Category toggle */}
      <div>
        <label className="block text-xs font-medium text-stone-500 mb-1.5">
          Category
        </label>
        <div className="flex rounded-lg border border-stone-200 overflow-hidden w-fit">
          {(["wedding", "indian", "casual"] as OutfitCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`
                px-4 py-1.5 text-xs font-medium transition-colors
                ${config.outfitCategory === cat
                  ? "bg-rose-400 text-white"
                  : "bg-white text-stone-600 hover:bg-stone-50"
                }
              `}
            >
              {categoryLabels[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Outfit variant */}
      <div>
        <label className="block text-xs font-medium text-stone-500 mb-1.5">
          Outfit
        </label>
        <div className="flex flex-wrap gap-2">
          {availableOutfits.map((outfit) => {
            const isActive = config.outfitId === outfit.id;
            return (
              <button
                key={outfit.id}
                onClick={() => updateAvatar(avatarType, { outfitId: outfit.id })}
                aria-pressed={isActive}
                className={`
                  flex flex-col items-center gap-1 px-3 py-2 rounded-xl border-2 transition-all min-w-[68px]
                  ${isActive
                    ? "bg-rose-50 border-rose-400 text-rose-600 shadow-sm scale-105"
                    : "bg-white text-stone-600 border-stone-200 hover:border-rose-300 hover:text-rose-500 hover:bg-rose-50"
                  }
                `}
              >
                {outfit.icon && (
                  <span className="text-xl leading-none" aria-hidden="true">
                    {outfit.icon}
                  </span>
                )}
                <span className="text-[11px] font-medium leading-tight text-center">
                  {outfit.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
