"use client";
import * as React from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Save, Share2, Shuffle } from "lucide-react";
import { PalettePicker } from "./palette-picker";
import { ColorHarmony } from "./color-harmony";
import { TrendingPalettes } from "./trending-palettes";
import { ImageColorExtractor } from "./image-color-extractor";
import { Button } from "./ui/button";
import { usePaletteStore } from "@/lib/store";
import { encodePaletteToQuery, generateHarmony } from "@/lib/colors";

interface Props {
  compact?: boolean;
}

export function PaletteStudio({ compact = false }: Props) {
  const router = useRouter();
  const { current, setCurrent, savePalette, saved } = usePaletteStore();
  const [shareCopied, setShareCopied] = React.useState(false);

  const baseColor = current[0] ?? "#888888";

  const goToOutfits = () => {
    const q = encodePaletteToQuery(current);
    router.push(`/outfits?colors=${q}`);
  };

  const sharePalette = async () => {
    const q = encodePaletteToQuery(current);
    const url = `${window.location.origin}/outfits?colors=${q}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 1500);
    } catch {}
  };

  const surpriseMe = () => {
    const types = ["analogous", "triadic", "complementary", "split-complementary", "monochromatic"] as const;
    const t = types[Math.floor(Math.random() * types.length)];
    const r = () =>
      "#" +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, "0");
    setCurrent(generateHarmony(r(), t));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <PalettePicker colors={current} onChange={setCurrent} />
        <ColorHarmony baseColor={baseColor} onApply={setCurrent} />
        {!compact && <ImageColorExtractor onExtract={setCurrent} />}
      </div>

      <aside className="space-y-6">
        <motion.div
          layout
          className="sticky top-20 space-y-4 rounded-2xl border border-ink-200 bg-white p-5 shadow-sm"
        >
          <div>
            <div className="text-xs uppercase tracking-widest text-ink-400">
              Locked palette
            </div>
            <div className="mt-2 flex h-12 overflow-hidden rounded-lg ring-1 ring-ink-200">
              {current.map((c, i) => (
                <div key={i} className="flex-1" style={{ background: c }} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button onClick={goToOutfits} disabled={current.length === 0}>
              Generate
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" onClick={surpriseMe}>
              <Shuffle className="h-4 w-4" />
              Surprise
            </Button>
            <Button variant="secondary" onClick={() => savePalette()}>
              <Save className="h-4 w-4" />
              Save
            </Button>
            <Button variant="secondary" onClick={sharePalette}>
              <Share2 className="h-4 w-4" />
              {shareCopied ? "Copied" : "Share"}
            </Button>
          </div>

          {saved.length > 0 && (
            <div>
              <div className="mb-2 text-xs uppercase tracking-widest text-ink-400">
                Saved
              </div>
              <div className="space-y-2">
                {saved.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setCurrent(p.colors)}
                    className="flex w-full items-center gap-2 rounded-lg border border-ink-200 p-1.5 text-left hover:border-ink-400"
                  >
                    <div className="flex h-6 w-24 overflow-hidden rounded">
                      {p.colors.map((c, i) => (
                        <div key={i} className="flex-1" style={{ background: c }} />
                      ))}
                    </div>
                    <span className="truncate text-xs text-ink-600">{p.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {!compact && (
          <div>
            <h3 className="mb-3 font-display text-lg">Trending palettes</h3>
            <TrendingPalettes onPick={setCurrent} />
          </div>
        )}
      </aside>
    </div>
  );
}
