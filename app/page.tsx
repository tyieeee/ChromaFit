import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";
import { LandingProductGrid } from "@/components/landing-product-grid";

export default function HomePage() {
  return (
    <main className="text-ink-900">
      {/* ═══════════════════ HERO ═══════════════════ */}
      <section className="relative overflow-hidden pb-0 pt-6 sm:pt-10">
        {/* Subtle gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#e4eaf3] via-[var(--color-surface)] to-[var(--color-surface)]" />

        <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8">
          {/* Headline */}
          <div className="animate-hero-fade text-center">
            <h1 className="mx-auto max-w-4xl font-sans text-[clamp(2.2rem,6.5vw,4.5rem)] font-extrabold leading-[1.05] tracking-tight">
              GEAR UP EVERY SEASON{" "}
              <br className="hidden sm:block" />
              EVERY <span className="italic">PALETTE!</span>
            </h1>
          </div>

          {/* CTA Buttons */}
          <div className="animate-hero-fade-delay mt-6 flex items-center justify-center gap-3">
            <Link
              href="/studio"
              className="rounded-full bg-ink-900 px-6 py-3 text-[12px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink-700"
            >
              Open Studio
            </Link>
            <Link
              href="/outfits?colors=0e0e10,b9a78b,e8d4b0,7d2a2a,f5f5f0"
              className="rounded-full border border-ink-300 bg-white px-6 py-3 text-[12px] font-semibold uppercase tracking-widest text-ink-900 transition-colors hover:bg-ink-50"
            >
              Explore All
            </Link>
          </div>

          {/* Hero Image Area */}
          <div className="animate-hero-fade-delay-2 relative mx-auto mt-8 max-w-3xl">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-t-[2rem] sm:aspect-[3/4] sm:max-w-lg">
              <Image
                src="/asd.png"
                alt="Fashion model"
                fill
                priority
                className="object-cover object-top"
                unoptimized
              />
            </div>

            {/* Floating avatars — bottom left */}
            <div className="absolute bottom-28 left-0 hidden sm:block">
              <div className="flex -space-x-2">
                {[
                  "/asd.png",
                  "https://images.unsplash.com/photo-1733392226806-876e2fdee027?auto=format&fit=crop&w=80&q=60",
                  "https://images.unsplash.com/photo-1682397125309-56077754235d?auto=format&fit=crop&w=80&q=60",
                ].map((src, i) => (
                  <div key={i} className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-[var(--color-surface)]">
                    <Image src={src} alt="" width={36} height={36} className="h-full w-full object-cover" unoptimized />
                  </div>
                ))}
              </div>
              <p className="mt-3 max-w-[180px] text-[11px] leading-relaxed text-ink-500">
                Color-matched outfits, curated from your palette. Perfect for any occasion and style.
              </p>
            </div>

            {/* Floating video card — bottom right */}
            <div className="absolute bottom-24 right-0 hidden sm:block">
              <div className="group relative h-28 w-40 overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="https://images.unsplash.com/photo-1772678595107-53de77ea6d2c?auto=format&fit=crop&w=400&q=70"
                  alt="Video preview"
                  fill
                  className="object-cover brightness-75"
                  unoptimized
                />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-ink-900">
                    <Play className="h-4 w-4 fill-current" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ EDITORIAL SECTION ═══════════════════ */}
      <section className="relative overflow-hidden py-16 sm:py-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
          <div className="relative rounded-[2rem] bg-[var(--color-surface-alt)] px-6 py-16 sm:px-12 sm:py-20">
            {/* Watermark text */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-[2rem]">
              <span className="watermark-text font-sans">CHROMAFIT</span>
            </div>

            {/* 3 editorial images */}
            <div className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8 items-center">
              {/* Left image — smaller */}
              <div className="flex flex-col gap-6">
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1733392226806-876e2fdee027?auto=format&fit=crop&w=600&h=800&q=80"
                    alt="Editorial 1"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <p className="text-[12px] leading-relaxed text-ink-500 max-w-[220px]">
                  Performance-driven gear for all — built for summer heat and winter cold.
                </p>
              </div>

              {/* Center image — larger */}
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl sm:aspect-[2/3]">
                <Image
                  src="https://images.unsplash.com/photo-1682397125309-56077754235d?auto=format&fit=crop&w=800&h=1100&q=85"
                  alt="Editorial 2"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* Right image — smaller + text */}
              <div className="flex flex-col gap-6">
                <p className="text-[12px] leading-relaxed text-ink-500 max-w-[220px] sm:ml-auto sm:text-right">
                  Stay warm, stay fit. Our curated looks blend insulation with flexibility to keep you going.
                </p>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1620831240896-205fd0f7b4bf?auto=format&fit=crop&w=600&h=800&q=80"
                    alt="Editorial 3"
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════ PRODUCT GRID ═══════════════════ */}
      <LandingProductGrid />
    </main>
  );
}
