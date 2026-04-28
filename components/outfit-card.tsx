"use client";
import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { matchAccuracy } from "@/lib/colors";
import type { OutfitItem } from "@/lib/types";

interface Props {
  item: OutfitItem;
  palette: string[];
  onPreview?: (item: OutfitItem) => void;
}

export function OutfitCard({ item, palette, onPreview }: Props) {
  const score =
    typeof item.matchScore === "number"
      ? item.matchScore
      : matchAccuracy(item.dominantColor, palette);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      className="group relative overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm"
    >
      <a
        href={item.sourceUrl}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="absolute right-3 top-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-ink-600 opacity-90 backdrop-blur transition-colors hover:bg-white"
        aria-label="Open source"
      >
        <ExternalLink className="h-3.5 w-3.5" />
      </a>

      <span className="absolute left-3 top-3 z-10 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-ink-700 backdrop-blur">
        {item.category}
      </span>

      {item.gender !== "unisex" && (
        <span className="absolute left-3 top-12 z-10 rounded-full bg-ink-900/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
          {item.gender}
        </span>
      )}

      <div className="relative aspect-[4/5] overflow-hidden bg-ink-100">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        {onPreview && (
          <button
            onClick={() => onPreview(item)}
            className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ink-900/70 py-2.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur transition-transform group-hover:translate-y-0"
          >
            <Eye className="h-3.5 w-3.5" />
            Quick preview
          </button>
        )}
      </div>

      <div className="space-y-2 p-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="line-clamp-2 text-sm font-medium leading-snug text-ink-900">
            {item.title}
          </h4>
          <div className="flex shrink-0 -space-x-1.5">
            {item.colors.map((c, i) => (
              <span
                key={i}
                className="h-5 w-5 rounded-full ring-2 ring-white"
                style={{ background: c }}
                title={c}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-ink-400">
            <span>Palette match</span>
            <span className={cn(score > 70 ? "text-emerald-600" : score > 40 ? "text-amber-600" : "text-rose-500")}>
              {score}%
            </span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-ink-900 to-ink-500"
              style={{ width: `${score}%` }}
            />
          </div>
        </div>

        <div className="text-[10px] uppercase tracking-widest text-ink-300">
          {item.domain}
        </div>
      </div>
    </motion.article>
  );
}

export function OutfitCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white">
      <div className="aspect-[4/5] animate-shimmer bg-[linear-gradient(110deg,#e6e6e9,45%,#f6f6f7,55%,#e6e6e9)] bg-[length:200%_100%]" />
      <div className="space-y-2 p-3">
        <div className="h-3 w-3/4 rounded bg-ink-100" />
        <div className="h-2 w-1/2 rounded bg-ink-100" />
        <div className="h-1 rounded bg-ink-100" />
      </div>
    </div>
  );
}
