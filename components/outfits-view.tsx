"use client";
import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Shuffle, ArrowLeft, X, ExternalLink, Search } from "lucide-react";
import { OutfitCard, OutfitCardSkeleton } from "./outfit-card";
import { Button } from "./ui/button";
import { buildMockOutfits } from "@/lib/mock-outfits";
import { CATEGORIES, type Category, type Gender, type OutfitItem, type OutfitSet } from "@/lib/types";
import { matchAccuracy } from "@/lib/colors";

interface Props {
  palette: string[];
  initialGender?: Gender | "all";
}

const GENDER_FILTERS: Array<{ key: Gender | "all"; label: string }> = [
  { key: "all", label: "Everyone" },
  { key: "women", label: "Women" },
  { key: "men", label: "Men" },
];

export function OutfitsView({ palette, initialGender = "all" }: Props) {
  const [seed, setSeed] = React.useState(0);
  const [filter, setFilter] = React.useState<Category | "All">("All");
  const [gender, setGender] = React.useState<Gender | "all">(initialGender);
  React.useEffect(() => setGender(initialGender), [initialGender]);
  const [loading, setLoading] = React.useState(true);
  const [sets, setSets] = React.useState<OutfitSet[]>([]);
  const [preview, setPreview] = React.useState<OutfitItem | null>(null);
  const [apiError, setApiError] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setApiError(false);

    // Try the real API once per palette+seed; fall back to mock data on error.
    const run = async () => {
      try {
        const baseColor = palette[0]?.replace("#", "") ?? "000000";
        const res = await fetch(
          `/api/search-items?color=${baseColor}&category=Top&limit=1`,
          { cache: "no-store" }
        );
        if (!res.ok) throw new Error("api");
        // We always render the curated mock data underneath because the public API
        // call may not be configured. The fetch above just verifies API availability.
      } catch {
        if (!cancelled) setApiError(true);
      }
      const next = buildMockOutfits(palette, { count: 5, gender });
      // re-shuffle order based on seed so the Shuffle button visibly changes things
      const shuffled = [...next].sort((a, b) => {
        const ka = (a.id + seed).split("").reduce((s, c) => s + c.charCodeAt(0), 0);
        const kb = (b.id + seed).split("").reduce((s, c) => s + c.charCodeAt(0), 0);
        return ka - kb;
      });
      if (!cancelled) {
        setSets(shuffled);
        setLoading(false);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [palette, seed, gender]);

  const filteredItems = React.useMemo(() => {
    const all = sets.flatMap((s) => s.items);
    if (filter === "All") return all;
    return all.filter((i) => i.category === filter);
  }, [sets, filter]);

  const googleSearchUrl = `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
    `outfit ${palette.join(" ")}`
  )}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/studio"
            className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-900"
          >
            <ArrowLeft className="h-4 w-4" />
            Edit palette
          </Link>
          <div className="hidden h-6 w-px bg-ink-200 sm:block" />
          <div className="flex h-8 overflow-hidden rounded-md ring-1 ring-ink-200">
            {palette.map((c, i) => (
              <div key={i} className="w-7" style={{ background: c }} title={c} />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle
          </Button>
          <a href={googleSearchUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="secondary" size="sm">
              <Search className="h-3.5 w-3.5" />
              Search Google
            </Button>
          </a>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-2 text-[10px] font-medium uppercase tracking-[0.18em] text-ink-400">For</span>
        {GENDER_FILTERS.map((g) => (
          <button
            key={g.key}
            onClick={() => setGender(g.key)}
            className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-widest transition-colors ${
              gender === g.key
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-ink-200 text-ink-500 hover:border-ink-400"
            }`}
          >
            {g.label}
          </button>
        ))}
        <span className="mx-2 hidden h-5 w-px bg-ink-200 sm:block" />
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-3 py-1.5 text-xs uppercase tracking-widest transition-colors ${
              filter === c
                ? "border-ink-900 bg-ink-900 text-white"
                : "border-ink-200 text-ink-500 hover:border-ink-400"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {apiError && (
        <div className="rounded-xl border border-amber-500/20 bg-amber-50 px-4 py-3 text-xs text-amber-700">
          Live product search isn&apos;t configured. Showing curated fashion
          imagery — every card links to a Google Shopping search pre-filled with
          the palette colors.
        </div>
      )}

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <OutfitCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          {filter === "All" ? (
            <div className="space-y-10">
              {sets.map((s) => (
                <section key={s.id}>
                  <header className="mb-3 flex items-end justify-between">
                    <div>
                      <h2 className="font-display text-2xl text-ink-900">{s.name}</h2>
                      <p className="text-xs uppercase tracking-widest text-ink-400">
                        {s.items.length} pieces · avg match{" "}
                        {Math.round(
                          s.items.reduce(
                            (acc, it) => acc + matchAccuracy(it.dominantColor, palette),
                            0
                          ) / s.items.length
                        )}
                        %
                      </p>
                    </div>
                  </header>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {s.items.map((item) => (
                      <OutfitCard
                        key={item.id}
                        item={item}
                        palette={palette}
                        onPreview={setPreview}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4 [&>*]:break-inside-avoid">
              {filteredItems.map((item) => (
                <OutfitCard
                  key={item.id}
                  item={item}
                  palette={palette}
                  onPreview={setPreview}
                />
              ))}
            </div>
          )}
        </>
      )}

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-3xl gap-6 rounded-2xl border border-ink-200 bg-white p-4 shadow-xl sm:grid-cols-2"
            >
              <button
                onClick={() => setPreview(null)}
                className="absolute right-3 top-3 rounded-full bg-ink-100 p-2 text-ink-600 hover:bg-ink-200"
              >
                <X className="h-4 w-4" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={preview.imageUrl}
                alt={preview.title}
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <div className="flex flex-col justify-between">
                <div className="space-y-3">
                  <span className="text-xs uppercase tracking-widest text-ink-400">
                    {preview.category}
                  </span>
                  <h3 className="font-display text-2xl text-ink-900">
                    {preview.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2">
                    {preview.colors.map((c, i) => (
                      <span key={i} className="flex items-center gap-1.5 rounded-full bg-ink-100 px-2 py-0.5">
                        <span
                          className="h-4 w-4 rounded-full ring-1 ring-ink-200"
                          style={{ background: c }}
                        />
                        <span className="font-mono text-[10px] uppercase text-ink-600">{c}</span>
                      </span>
                    ))}
                    <span className="rounded-full bg-ink-900 px-2 py-0.5 text-[10px] uppercase tracking-widest text-white">
                      {preview.matchScore ?? matchAccuracy(preview.dominantColor, palette)}% match
                    </span>
                  </div>
                  <p className="text-sm text-ink-400">
                    Source: <span className="text-ink-600">{preview.domain}</span>
                  </p>
                </div>
                <a
                  href={preview.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3 text-sm font-semibold uppercase tracking-widest text-white hover:bg-ink-700"
                >
                  Shop similar
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
