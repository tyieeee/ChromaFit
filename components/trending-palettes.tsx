"use client";
import * as React from "react";
import { motion } from "framer-motion";
import { TRENDING_PALETTES } from "@/lib/colors";

interface Props {
  onPick: (colors: string[]) => void;
}

export function TrendingPalettes({ onPick }: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {TRENDING_PALETTES.map((p, i) => (
        <motion.button
          key={p.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.04 }}
          onClick={() => onPick(p.colors)}
          className="group overflow-hidden rounded-xl border border-ink-200 bg-white text-left shadow-sm transition-colors hover:border-ink-400"
        >
          <div className="flex h-16">
            {p.colors.map((c, idx) => (
              <div
                key={idx}
                className="flex-1 transition-all group-hover:flex-[1.05]"
                style={{ background: c }}
              />
            ))}
          </div>
          <div className="px-3 py-2">
            <div className="text-sm font-medium text-ink-900">{p.name}</div>
            <div className="text-xs text-ink-400">{p.description}</div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
