"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { generateHarmony, type HarmonyType } from "@/lib/colors";
import { cn } from "@/lib/utils";

const HARMONIES: { id: HarmonyType; label: string; hint: string }[] = [
  { id: "complementary", label: "Complementary", hint: "Opposite hues" },
  { id: "analogous", label: "Analogous", hint: "Neighboring hues" },
  { id: "triadic", label: "Triadic", hint: "Three even points" },
  { id: "split-complementary", label: "Split", hint: "Soft tension" },
  { id: "monochromatic", label: "Monochromatic", hint: "One hue, many tones" },
];

interface Props {
  baseColor: string;
  onApply: (colors: string[]) => void;
}

export function ColorHarmony({ baseColor, onApply }: Props) {
  const [active, setActive] = React.useState<HarmonyType>("analogous");
  const colors = React.useMemo(
    () => generateHarmony(baseColor, active),
    [baseColor, active]
  );

  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg">Harmony rules</h3>
          <p className="text-xs text-ink-400">
            Generated from{" "}
            <span className="font-mono uppercase">{baseColor}</span>
          </p>
        </div>
        <button
          onClick={() => onApply(colors)}
          className="rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink-700"
        >
          Apply palette
        </button>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {HARMONIES.map((h) => (
          <button
            key={h.id}
            onClick={() => setActive(h.id)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs transition-colors",
              active === h.id
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-ink-200 text-ink-500 hover:border-ink-400"
            )}
            title={h.hint}
          >
            {h.label}
          </button>
        ))}
      </div>

      <motion.div
        key={active + baseColor}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-5 grid grid-cols-5 overflow-hidden rounded-xl"
      >
        {colors.map((c, i) => (
          <div
            key={`${c}-${i}`}
            className="flex aspect-[3/4] items-end p-2"
            style={{ background: c }}
          >
            <span className="rounded bg-black/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-white">
              {c}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
