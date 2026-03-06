import { useRef, useState } from "react";
import { useConfiguratorStore } from "../state/useConfiguratorStore";
import { AvatarRenderer } from "../components/AvatarRenderer";
import { ControlPanel } from "../components/ControlPanel";
import { PalettePicker } from "../components/PalettePicker";

async function exportAvatarsToImage(container: HTMLDivElement): Promise<void> {
  const svgs = container.querySelectorAll<SVGSVGElement>("svg");
  if (svgs.length < 2) return;

  const PAD = 44;
  const GAP = 56;
  const AW = 200;
  const AH = 450;
  const TITLE_Y = 40;
  const LABEL_Y = 72;
  const AVATAR_Y = 90;
  const canvasW = PAD + AW + GAP + AW + PAD;   // 544
  const canvasH = AVATAR_Y + AH + PAD;          // 584

  const canvas = document.createElement("canvas");
  canvas.width = canvasW * 2;   // 2x for retina
  canvas.height = canvasH * 2;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(2, 2);

  // Background
  ctx.fillStyle = "#fafaf9";
  ctx.fillRect(0, 0, canvasW, canvasH);

  // Subtle card backgrounds for each avatar
  const cardPad = 10;
  for (const xOff of [PAD - cardPad, PAD + AW + GAP - cardPad]) {
    ctx.fillStyle = "#f0ece8";
    roundRect(ctx, xOff, AVATAR_Y - cardPad, AW + cardPad * 2, AH + cardPad * 2 + 18, 16);
    ctx.fill();
  }

  // Title
  ctx.fillStyle = "#292524";
  ctx.font = "bold 15px Inter, system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Couple Outfit Configurator", canvasW / 2, TITLE_Y);

  const labels = ["Bride", "Groom"];
  const xOffsets = [PAD, PAD + AW + GAP];

  for (let i = 0; i < 2; i++) {
    const svg = svgs[i];
    const serialized = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([serialized], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    await new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => {
        // Avatar label
        ctx.fillStyle = "#78716c";
        ctx.font = "600 11px Inter, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(labels[i].toUpperCase(), xOffsets[i] + AW / 2, LABEL_Y);
        // Avatar SVG
        ctx.drawImage(img, xOffsets[i], AVATAR_Y, AW, AH);
        URL.revokeObjectURL(url);
        resolve();
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(); };
      img.src = url;
    });
  }

  const link = document.createElement("a");
  link.download = "couple-outfit.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export default function Home() {
  const { couple, reset } = useConfiguratorStore((s) => ({
    couple: s.couple,
    reset: s.reset,
  }));

  const avatarSectionRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  async function handleExport() {
    if (!avatarSectionRef.current || isExporting) return;
    setIsExporting(true);
    try {
      await exportAvatarsToImage(avatarSectionRef.current);
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-100 via-rose-50/30 to-stone-200 flex flex-col">
      {/* ── Header ───────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-stone-100 shadow-sm">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-base font-bold text-stone-800 tracking-tight">
              Couple Outfit Configurator
            </h1>
            <p className="text-xs text-stone-400 mt-0.5">POC — Layered SVG Avatars</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="px-4 py-2 rounded-lg text-sm font-medium text-rose-500 border border-rose-200 hover:bg-rose-50 hover:border-rose-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1.5"
            >
              {isExporting ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                  </svg>
                  Exporting…
                </>
              ) : (
                <>
                  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2 11v2a1 1 0 001 1h10a1 1 0 001-1v-2" />
                    <path d="M8 2v8M5 7l3 3 3-3" />
                  </svg>
                  Export PNG
                </>
              )}
            </button>
            <button
              onClick={reset}
              className="px-4 py-2 rounded-lg text-sm font-medium text-stone-500 border border-stone-200 hover:border-rose-300 hover:text-rose-500 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-5">
        <div className="flex flex-col lg:grid lg:grid-cols-[448px_1fr] lg:gap-5 gap-5 items-start">

          {/* ── Left column — avatars (sticky on desktop) ────────────── */}
          <div className="lg:sticky lg:top-[57px] flex flex-col gap-4">
            <section aria-label="Couple palette">
              <PalettePicker />
            </section>
            <section
              aria-label="Avatar preview"
              ref={avatarSectionRef}
              className="flex justify-center gap-6"
            >
              <AvatarRenderer config={couple.bride} label="Bride" />
              <AvatarRenderer config={couple.groom} label="Groom" />
            </section>
          </div>

          {/* ── Right column — controls ───────────────────────────────── */}
          <section aria-label="Customization controls">
            <ControlPanel />
          </section>

        </div>
      </main>

      <footer className="text-center py-3 text-xs text-stone-400">
        Couple Outfit Configurator — POC
      </footer>
    </div>
  );
}
