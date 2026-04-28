"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  children: React.ReactNode;
  /** Editorial heading shown over the image side. */
  visualTitle: string;
  visualSubtitle: string;
  /** Image URL for the visual side. Defaults to a curated editorial outfit. */
  visualSrc?: string;
}

/**
 * Split-screen auth layout matching the ChromaFit dashboard palette.
 * Left: editorial outfit image with overlay text. Right: form area.
 */
export function AuthShell({
  children,
  visualTitle,
  visualSubtitle,
  visualSrc = "https://images.unsplash.com/photo-1682397125309-56077754235d?auto=format&fit=crop&w=900&h=1200&q=85",
}: Props) {
  return (
    <main className="min-h-dvh text-ink-900">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#e4eaf3] via-[var(--color-surface)] to-[var(--color-surface)]" />
        <div className="relative z-10 mx-auto flex min-h-dvh max-w-[1400px] items-center justify-center p-4 sm:p-8">
          <div className="grid w-full overflow-hidden rounded-[2rem] border border-ink-200 bg-white shadow-[0_30px_80px_-40px_rgba(15,15,20,0.25)] lg:grid-cols-2">
            {/* Visual side */}
            <aside className="relative hidden min-h-[640px] overflow-hidden lg:block">
              <Image
                src={visualSrc}
                alt=""
                fill
                priority
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-ink-900/20 to-transparent" />

              {/* Logo top-left */}
              <Link
                href="/"
                className="absolute left-8 top-8 inline-flex items-center gap-2 text-white"
              >
                <span className="font-display text-2xl tracking-tight">
                  CHROMAFIT
                </span>
              </Link>

              {/* Floating palette card */}
              <div className="absolute right-8 top-8 rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-400">
                  Today&apos;s palette
                </p>
                <div className="mt-2 flex h-8 w-32 overflow-hidden rounded-md ring-1 ring-ink-200">
                  {["#0e0e10", "#b9a78b", "#e8d4b0", "#7d2a2a", "#f5f5f0"].map(
                    (c, i) => (
                      <div key={i} className="flex-1" style={{ background: c }} />
                    )
                  )}
                </div>
              </div>

              {/* Bottom copy */}
              <div className="absolute inset-x-0 bottom-0 p-8 text-white">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">
                  {visualSubtitle}
                </p>
                <h2 className="mt-3 max-w-md font-sans text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                  {visualTitle}
                </h2>
              </div>
            </aside>

            {/* Form side */}
            <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
              <div className="w-full max-w-md">{children}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
