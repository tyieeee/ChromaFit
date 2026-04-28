import { OutfitCardSkeleton } from "@/components/outfit-card";

export default function Loading() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-8 space-y-3">
        <div className="h-3 w-32 rounded bg-ink-100" />
        <div className="h-10 w-2/3 rounded bg-ink-100" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <OutfitCardSkeleton key={i} />
        ))}
      </div>
    </main>
  );
}
