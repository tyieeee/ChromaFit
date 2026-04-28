"use client";

const ITEMS = [
  "ChromaFit Studio",
  "Color-matched outfits",
  "ChromaFit Studio",
  "Color-matched outfits",
  "ChromaFit Studio",
  "Color-matched outfits",
  "ChromaFit Studio",
  "Color-matched outfits",
  "ChromaFit Studio",
  "Color-matched outfits",
];

export function TickerBar() {
  return (
    <div className="relative overflow-hidden border-y border-ink-700/60 bg-ink-900 py-2.5">
      <div className="animate-marquee flex whitespace-nowrap">
        {ITEMS.map((txt, i) => (
          <span
            key={i}
            className="mx-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/60"
          >
            <span>{txt}</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </span>
        ))}
        {ITEMS.map((txt, i) => (
          <span
            key={`dup-${i}`}
            className="mx-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-white/60"
          >
            <span>{txt}</span>
            <span className="h-1 w-1 rounded-full bg-white/30" />
          </span>
        ))}
      </div>
    </div>
  );
}
