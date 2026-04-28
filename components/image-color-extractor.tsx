"use client";
import * as React from "react";
import { Upload } from "lucide-react";

interface Props {
  onExtract: (colors: string[]) => void;
}

// ---------------------------------------------------------------------------
// Clothing-aware dominant color extractor.
//
// Strategy: assume an outfit photo where the model is roughly centered. We
//   1. Downscale onto a canvas.
//   2. Sample edge pixels to estimate the background color (and reject it).
//   3. Skip skin-tone pixels (face/arms) using HSL heuristics.
//   4. Heavily weight the central torso/legs band — this is where the clothing
//      lives in a full-body editorial shot.
//   5. Bucket what remains and return the top distinct colors.
// ---------------------------------------------------------------------------

interface RGB {
  r: number;
  g: number;
  b: number;
}

function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = ((gn - bn) / d + (gn < bn ? 6 : 0)) * 60;
        break;
      case gn:
        h = ((bn - rn) / d + 2) * 60;
        break;
      default:
        h = ((rn - gn) / d + 4) * 60;
    }
  }
  return { h, s, l };
}

const isSkinTone = (r: number, g: number, b: number) => {
  const { h, s, l } = rgbToHsl(r, g, b);
  // Loose skin-tone band: warm hues, moderate saturation, mid-light.
  return h >= 0 && h <= 50 && s > 0.18 && s < 0.6 && l > 0.32 && l < 0.78;
};

const colorDistance = (a: RGB, b: RGB) =>
  Math.abs(a.r - b.r) + Math.abs(a.g - b.g) + Math.abs(a.b - b.b);

function extractDominantColors(img: HTMLImageElement, count = 5): string[] {
  const w = 100;
  const h = Math.max(1, Math.round((img.height / img.width) * w));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return [];
  ctx.drawImage(img, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  // ---- 1. Estimate background color from a 2px frame around the canvas.
  const edgeBuckets = new Map<string, { rgb: RGB; n: number }>();
  const isEdge = (x: number, y: number) =>
    x < 2 || x >= w - 2 || y < 2 || y >= h - 2;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!isEdge(x, y)) continue;
      const i = (y * w + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
      const cur = edgeBuckets.get(key);
      if (cur) {
        cur.rgb.r += r;
        cur.rgb.g += g;
        cur.rgb.b += b;
        cur.n += 1;
      } else {
        edgeBuckets.set(key, { rgb: { r, g, b }, n: 1 });
      }
    }
  }
  const sortedEdges = [...edgeBuckets.values()].sort((a, b) => b.n - a.n);
  const backgrounds: RGB[] = sortedEdges.slice(0, 2).map((e) => ({
    r: Math.round(e.rgb.r / e.n),
    g: Math.round(e.rgb.g / e.n),
    b: Math.round(e.rgb.b / e.n),
  }));

  // ---- 2. Sample inner area, skip skin / background, weight by region.
  const buckets = new Map<string, { rgb: RGB; n: number }>();
  // Top 18% usually has hair/face/sky → exclude. Bottom 4% often has floor.
  const yStart = Math.floor(h * 0.18);
  const yEnd = Math.floor(h * 0.96);
  // Center horizontal band weighted higher (where the body sits).
  const xMid = w / 2;
  for (let y = yStart; y < yEnd; y++) {
    // Weight: torso (upper half of body) and legs (lower half) get extra
    // votes; arms/edges get fewer.
    const yt = (y - yStart) / (yEnd - yStart);
    const verticalWeight = yt < 0.55 ? 2 : 3; // legs bias slightly higher
    for (let x = 2; x < w - 2; x++) {
      const i = (y * w + x) * 4;
      const a = data[i + 3];
      if (a < 200) continue;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const px = { r, g, b };
      // Skip background-similar pixels.
      if (backgrounds.some((bg) => colorDistance(bg, px) < 30)) continue;
      // Skip skin tones (face, hands, legs without clothing).
      if (isSkinTone(r, g, b)) continue;
      // Centered pixels weighted higher (clothing > arms).
      const dx = Math.abs(x - xMid) / xMid; // 0 at center, 1 at edges
      const horizontalWeight = dx < 0.35 ? 3 : dx < 0.6 ? 2 : 1;
      const weight = verticalWeight * horizontalWeight;
      const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
      const cur = buckets.get(key);
      if (cur) {
        cur.rgb.r += r * weight;
        cur.rgb.g += g * weight;
        cur.rgb.b += b * weight;
        cur.n += weight;
      } else {
        buckets.set(key, { rgb: { r: r * weight, g: g * weight, b: b * weight }, n: weight });
      }
    }
  }

  const sorted = [...buckets.values()].sort((a, b) => b.n - a.n);
  const result: RGB[] = [];
  for (const c of sorted.slice(0, count * 4)) {
    const px = {
      r: Math.round(c.rgb.r / c.n),
      g: Math.round(c.rgb.g / c.n),
      b: Math.round(c.rgb.b / c.n),
    };
    if (result.some((p) => colorDistance(p, px) < 50)) continue;
    result.push(px);
    if (result.length >= count) break;
  }
  const toHex = (n: number) => n.toString(16).padStart(2, "0");
  return result.map(({ r, g, b }) => `#${toHex(r)}${toHex(g)}${toHex(b)}`);
}

export function ImageColorExtractor({ onExtract }: Props) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [preview, setPreview] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleFile = (file: File) => {
    setLoading(true);
    const url = URL.createObjectURL(file);
    setPreview(url);
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const colors = extractDominantColors(img, 5);
        if (colors.length) onExtract(colors);
      } finally {
        setLoading(false);
      }
    };
    img.onerror = () => setLoading(false);
    img.src = url;
  };

  return (
    <div className="rounded-2xl border border-dashed border-ink-300 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg">Extract from outfit photo</h3>
          <p className="text-xs text-ink-400">
            Upload a full-body shot. We&apos;ll pull the clothing colors only —
            background and skin tones are filtered out.
          </p>
        </div>
        <button
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white hover:bg-ink-700"
        >
          <Upload className="h-3.5 w-3.5" />
          {loading ? "Reading…" : "Upload"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
          }}
        />
      </div>

      {preview && (
        // Using a plain img tag to avoid next/image remote pattern restrictions for blob URLs.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt="uploaded preview"
          className="mt-4 max-h-48 w-full rounded-lg object-cover"
        />
      )}
    </div>
  );
}
