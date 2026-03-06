import { useState } from "react";
import { AvatarType } from "../../types/avatar";
import {
  skinTones,
  brideBodyTypes,
  groomBodyTypes,
  heights,
  brideHairStyles,
  groomHairStyles,
  hairColors,
  beardStyles,
} from "../../config/avatarOptions";
import { useConfiguratorStore } from "../../state/useConfiguratorStore";
import { OutfitSelector } from "../OutfitSelector";

export function ControlPanel() {
  const [activeTab, setActiveTab] = useState<AvatarType>("bride");

  const config = useConfiguratorStore((s) => s.couple[activeTab]);
  const updateAvatar = useConfiguratorStore((s) => s.updateAvatar);
  const overrideColor = useConfiguratorStore((s) => s.overrideColor);

  const bodyTypes = activeTab === "bride" ? brideBodyTypes : groomBodyTypes;
  const hairStyles = activeTab === "bride" ? brideHairStyles : groomHairStyles;

  return (
    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex flex-col gap-5">
      {/* ── Tab selector ───────────────────────────────────────────── */}
      <div className="flex rounded-xl border border-stone-200 overflow-hidden w-fit self-center">
        {(["bride", "groom"] as AvatarType[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              px-6 py-2 text-sm font-semibold capitalize transition-colors
              ${activeTab === tab
                ? "bg-rose-400 text-white"
                : "bg-white text-stone-500 hover:bg-stone-50"
              }
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* ── Skin tone ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Skin Tone
          </label>
          <div className="flex gap-2">
            {skinTones.map((tone) => (
              <button
                key={tone.id}
                onClick={() => updateAvatar(activeTab, { skinToneId: tone.id })}
                title={tone.label}
                className={`
                  w-8 h-8 rounded-full border-2 transition-transform hover:scale-110
                  ${config.skinToneId === tone.id
                    ? "border-rose-400 scale-110 shadow"
                    : "border-stone-200"
                  }
                `}
                style={{ backgroundColor: tone.color }}
                aria-label={tone.label}
                aria-pressed={config.skinToneId === tone.id}
              />
            ))}
          </div>
        </div>

        {/* ── Body type ──────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Body Type
          </label>
          <div className="flex flex-wrap gap-1.5">
            {bodyTypes.map((bt) => (
              <button
                key={bt.id}
                onClick={() => updateAvatar(activeTab, { bodyTypeId: bt.id })}
                className={`
                  px-2.5 py-1 rounded-lg text-xs font-medium border transition-all
                  ${config.bodyTypeId === bt.id
                    ? "bg-rose-400 text-white border-rose-400"
                    : "bg-white text-stone-600 border-stone-200 hover:border-rose-300"
                  }
                `}
              >
                {bt.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Height ─────────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Height
          </label>
          <div className="flex flex-wrap gap-1.5">
            {heights.map((h) => {
              const note = activeTab === "bride" ? h.brideNote : h.groomNote;
              const isActive = config.heightId === h.id;
              return (
                <button
                  key={h.id}
                  onClick={() => updateAvatar(activeTab, { heightId: h.id })}
                  title={note}
                  className={`
                    flex flex-col items-center px-2.5 py-1 rounded-lg text-xs font-medium border transition-all
                    ${isActive
                      ? "bg-rose-400 text-white border-rose-400"
                      : "bg-white text-stone-600 border-stone-200 hover:border-rose-300"
                    }
                  `}
                >
                  <span>{h.label}</span>
                  <span className={`text-[9px] font-normal leading-none mt-0.5 ${
                    isActive ? "text-rose-100" : "text-stone-400"
                  }`}>{note}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Glasses toggle ─────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Glasses
          </label>
          <button
            onClick={() => updateAvatar(activeTab, { glasses: !config.glasses })}
            role="switch"
            aria-checked={config.glasses}
            className={`
              relative inline-flex w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400
              ${config.glasses ? "bg-rose-400" : "bg-stone-200"}
            `}
          >
            <span
              className={`
                absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200
                ${config.glasses ? "translate-x-6" : "translate-x-0"}
              `}
            />
          </button>
        </div>

        {/* ── Outfit selector ────────────────────────────────────────── */}
        <div className="sm:col-span-2 lg:col-span-2">
          <OutfitSelector avatarType={activeTab} />
        </div>

        {/* ── Primary color override ─────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`color-override-${activeTab}`}
            className="text-xs font-medium text-stone-500 uppercase tracking-wide"
          >
            Primary Color
          </label>
          <div className="flex items-center gap-2">
            <input
              id={`color-override-${activeTab}`}
              type="color"
              value={config.colors.primary}
              onChange={(e) => overrideColor(activeTab, { primary: e.target.value })}
              className="w-9 h-9 rounded-lg border border-stone-200 cursor-pointer p-0.5 bg-white"
            />
            <span className="text-xs text-stone-400 font-mono">
              {config.colors.primary}
            </span>
          </div>
        </div>

        {/* ── Hair style ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Hair Style
          </label>
          <div className="flex flex-wrap gap-1.5">
            {hairStyles.map((hs) => (
              <button
                key={hs.id}
                onClick={() => updateAvatar(activeTab, { hairStyleId: hs.id })}
                className={`
                  px-2.5 py-1 rounded-lg text-xs font-medium border transition-all
                  ${config.hairStyleId === hs.id
                    ? "bg-rose-400 text-white border-rose-400"
                    : "bg-white text-stone-600 border-stone-200 hover:border-rose-300"
                  }
                `}
              >
                {hs.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── Hair color ─────────────────────────────────────────────── */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
            Hair Color
          </label>
          <div className="flex flex-wrap gap-2">
            {hairColors.map((hc) => (
              <button
                key={hc.id}
                onClick={() => updateAvatar(activeTab, { hairColorId: hc.id })}
                title={hc.label}
                aria-label={hc.label}
                aria-pressed={config.hairColorId === hc.id}
                className={`
                  w-7 h-7 rounded-full border-2 transition-transform hover:scale-110
                  ${config.hairColorId === hc.id
                    ? "border-rose-400 scale-110 shadow"
                    : "border-stone-200"
                  }
                `}
                style={{ backgroundColor: hc.color }}
              />
            ))}
          </div>
        </div>

        {/* ── Beard (groom only) ─────────────────────────────────────── */}
        {activeTab === "groom" && (
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-stone-500 uppercase tracking-wide">
              Beard
            </label>
            <div className="flex flex-wrap gap-1.5">
              {beardStyles.map((bs) => (
                <button
                  key={bs.id}
                  onClick={() => updateAvatar(activeTab, { beardStyleId: bs.id })}
                  className={`
                    px-2.5 py-1 rounded-lg text-xs font-medium border transition-all
                    ${config.beardStyleId === bs.id
                      ? "bg-rose-400 text-white border-rose-400"
                      : "bg-white text-stone-600 border-stone-200 hover:border-rose-300"
                    }
                  `}
                >
                  {bs.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
