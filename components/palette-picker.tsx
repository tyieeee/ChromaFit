"use client";
import * as React from "react";
import { HexColorPicker, HexColorInput } from "react-colorful";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Plus, Trash2, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { contrastRatio, readableOn, wcagLevel } from "@/lib/colors";
import { Button } from "@/components/ui/button";

interface Props {
  colors: string[];
  onChange: (colors: string[]) => void;
  max?: number;
}

export function PalettePicker({ colors, onChange, max = 6 }: Props) {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const [copied, setCopied] = React.useState<number | null>(null);

  const safeIdx = Math.min(activeIdx, Math.max(0, colors.length - 1));
  const active = colors[safeIdx] ?? "#888888";

  const update = (hex: string) => {
    const next = colors.map((c, i) => (i === safeIdx ? hex : c));
    onChange(next);
  };

  const remove = (i: number) => {
    const next = colors.filter((_, idx) => idx !== i);
    onChange(next);
    if (safeIdx >= next.length) setActiveIdx(Math.max(0, next.length - 1));
  };

  const add = () => {
    if (colors.length >= max) return;
    onChange([...colors, "#cccccc"]);
    setActiveIdx(colors.length);
  };

  const copy = async (i: number, hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(i);
      setTimeout(() => setCopied(null), 1200);
    } catch {}
  };

  return (
    <div className="grid gap-6 md:grid-cols-[260px_1fr]">
      <div className="rounded-2xl border border-ink-200 bg-white p-4 shadow-sm">
        <HexColorPicker
          color={active}
          onChange={update}
          style={{ width: "100%", height: 220 }}
        />
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs uppercase tracking-widest text-ink-400">
            Hex
          </span>
          <HexColorInput
            color={active}
            onChange={update}
            prefixed
            className="flex-1 rounded-md border border-ink-200 bg-ink-50 px-2 py-1.5 text-sm uppercase tracking-wider text-ink-900 outline-none focus:border-ink-400"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg">Your palette</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={add}
            disabled={colors.length >= max}
          >
            <Plus className="h-3.5 w-3.5" />
            Add color
          </Button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <AnimatePresence initial={false}>
            {colors.map((hex, i) => {
              const fg = readableOn(hex);
              const ratio = contrastRatio(hex, fg);
              const lvl = wcagLevel(ratio);
              const isActive = i === safeIdx;
              return (
                <motion.button
                  key={`${hex}-${i}`}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onClick={() => setActiveIdx(i)}
                  className={cn(
                    "group relative aspect-[5/6] overflow-hidden rounded-2xl border text-left transition-all",
                    isActive
                      ? "border-ink-900 ring-2 ring-ink-300"
                      : "border-ink-200 hover:border-ink-400"
                  )}
                  style={{ background: hex, color: fg }}
                >
                  <div className="flex h-full flex-col justify-between p-3">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-medium uppercase tracking-widest text-white">
                        {lvl}
                      </span>
                      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => {
                            e.stopPropagation();
                            copy(i, hex);
                          }}
                          className="rounded-full bg-black/30 p-1.5 text-white hover:bg-black/50"
                          aria-label="Copy hex"
                        >
                          {copied === i ? (
                            <Check className="h-3.5 w-3.5" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </span>
                        {colors.length > 1 && (
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              remove(i);
                            }}
                            className="rounded-full bg-black/30 p-1.5 text-white hover:bg-black/50"
                            aria-label="Remove color"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-sm uppercase tracking-wider">
                        {hex}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest opacity-70">
                        contrast {ratio.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
