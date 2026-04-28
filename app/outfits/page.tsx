import { Suspense } from "react";
import { OutfitsView } from "@/components/outfits-view";
import { decodePaletteFromQuery } from "@/lib/colors";
import type { Gender } from "@/lib/types";

export const metadata = {
  title: "Outfits · ChromaFit",
};

interface PageProps {
  searchParams: { colors?: string; gender?: string };
}

function parseGender(raw?: string): Gender | "all" {
  if (raw === "men" || raw === "women") return raw;
  return "all";
}

export default function OutfitsPage({ searchParams }: PageProps) {
  const palette = decodePaletteFromQuery(searchParams.colors ?? null);
  const safe =
    palette.length > 0
      ? palette
      : ["#0e0e10", "#b9a78b", "#e8d4b0", "#7d2a2a", "#f5f5f0"];
  const gender = parseGender(searchParams.gender);
  const headline =
    gender === "men"
      ? { eyebrow: "Men's edit", title: "MEN'S LOOKS FOR YOUR" }
      : gender === "women"
      ? { eyebrow: "Women's edit", title: "WOMEN'S LOOKS FOR YOUR" }
      : { eyebrow: "Generated outfits", title: "LOOKS FOR YOUR" };

  return (
    <main className="min-h-dvh text-ink-900">
      <section className="relative overflow-hidden pb-0 pt-6 sm:pt-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e4eaf3] via-[var(--color-surface)] to-[var(--color-surface)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <header className="mb-10 text-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink-400">{headline.eyebrow}</span>
            <h1 className="mt-2 font-sans text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight">
              {headline.title} <span className="italic">PALETTE</span>
            </h1>
          </header>
          <Suspense fallback={<div className="text-ink-400">Loading…</div>}>
            <OutfitsView palette={safe} initialGender={gender} />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
