"use client";
import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl">Something went sideways</h1>
      <p className="mt-3 text-ink-400">
        We couldn&apos;t generate outfits for that palette. Try again, or head
        back to the studio.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          onClick={reset}
          className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink-700"
        >
          Try again
        </button>
        <Link
          href="/studio"
          className="rounded-full border border-ink-200 px-5 py-2.5 text-sm text-ink-700 hover:bg-ink-50"
        >
          Back to studio
        </Link>
      </div>
    </main>
  );
}
