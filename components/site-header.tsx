import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-[var(--color-surface)]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
        {/* Left nav */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="/studio" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
            Studio
          </Link>
          <Link href="/outfits?colors=0e0e10,b9a78b,e8d4b0,7d2a2a,f5f5f0&gender=men" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
            Men
          </Link>
          <Link href="/outfits?colors=e8d4b0,f5f5f0,7d2a2a,b9a78b,3a4d3a&gender=women" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
            Women
          </Link>
          <Link href="/studio" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
            Trending
          </Link>
        </nav>

        {/* Center logo */}
        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-display text-2xl tracking-tight text-ink-900 sm:text-[1.65rem]">
            CHROMAFIT
          </span>
        </Link>

        {/* Right nav */}
        <div className="flex items-center gap-4">
          <nav className="hidden items-center gap-6 lg:flex">
            <Link href="/studio" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
              Seasonal
            </Link>
            <Link href="/studio" className="text-[13px] font-medium uppercase tracking-[0.12em] text-ink-600 transition-colors hover:text-ink-900">
              Accessories
            </Link>
          </nav>
          <Link
            href="/signin"
            className="rounded-full bg-ink-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink-700"
          >
            Sign in / up
          </Link>
          <Link href="/outfits" className="grid h-9 w-9 place-items-center rounded-full bg-ink-900 text-white transition-colors hover:bg-ink-700">
            <ShoppingBag className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </header>
  );
}
