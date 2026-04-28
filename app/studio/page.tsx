import { PaletteStudio } from "@/components/palette-studio";

export const metadata = {
  title: "Studio · ChromaFit",
};

export default function StudioPage() {
  return (
    <main className="min-h-dvh text-ink-900">
      <section className="relative overflow-hidden pb-0 pt-6 sm:pt-10">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e4eaf3] via-[var(--color-surface)] to-[var(--color-surface)]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <header className="mb-10 text-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink-400">Design your look</span>
            <h1 className="mt-2 font-sans text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight">
              PALETTE <span className="italic">STUDIO</span>
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-ink-500">
              Pick colors, apply harmony rules, or extract a palette from a photo.
              When you&apos;re ready, generate a full set of outfit looks.
            </p>
          </header>
          <PaletteStudio />
        </div>
      </section>
    </main>
  );
}
