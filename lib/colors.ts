import chroma from "chroma-js";

export type HarmonyType =
  | "complementary"
  | "analogous"
  | "triadic"
  | "split-complementary"
  | "monochromatic";

export interface TrendingPalette {
  name: string;
  description: string;
  colors: string[];
}

export const TRENDING_PALETTES: TrendingPalette[] = [
  {
    name: "Autumn 2024",
    description: "Warm earth tones for crisp days",
    colors: ["#5b3a29", "#a0522d", "#d2a679", "#e8d4b0", "#3a2e2a"],
  },
  {
    name: "Coastal Grandma",
    description: "Linen, sand, and seafoam",
    colors: ["#f4ede4", "#cdbfa6", "#8da691", "#5b7065", "#dfe7e2"],
  },
  {
    name: "Cyberpunk Neon",
    description: "Electric night-city energy",
    colors: ["#0a0a23", "#ff00aa", "#00f0ff", "#7c3aed", "#f5f5f7"],
  },
  {
    name: "Quiet Luxury",
    description: "Cashmere, taupe, and ivory",
    colors: ["#1f1d1a", "#7a6b58", "#b9a78b", "#e6dccd", "#f7f3ec"],
  },
  {
    name: "Tokyo Streetwear",
    description: "Charcoal, white, with a pop",
    colors: ["#0e0e10", "#2b2b30", "#bfbfbf", "#f1f1f1", "#e63946"],
  },
  {
    name: "Sunset Boulevard",
    description: "Pink dusk gradient",
    colors: ["#2b1055", "#7597de", "#ffaa5b", "#ff5e62", "#ffe1c4"],
  },
];

const safeHex = (hex: string) => {
  try {
    return chroma(hex).hex();
  } catch {
    return "#888888";
  }
};

export function generateHarmony(base: string, type: HarmonyType): string[] {
  const c = chroma.valid(base) ? chroma(base) : chroma("#888888");
  const [h, s, l] = c.hsl();
  const H = isNaN(h) ? 0 : h;

  const fromHsl = (hh: number, ss = s, ll = l) =>
    chroma.hsl((hh + 360) % 360, ss, ll).hex();

  switch (type) {
    case "complementary":
      return [
        c.hex(),
        fromHsl(H + 180),
        fromHsl(H, Math.max(0, s - 0.2), Math.min(0.95, l + 0.2)),
        fromHsl(H + 180, Math.max(0, s - 0.2), Math.max(0.05, l - 0.2)),
        fromHsl(H, s, Math.max(0.08, l - 0.35)),
      ];
    case "analogous":
      return [
        fromHsl(H - 30),
        fromHsl(H - 15),
        c.hex(),
        fromHsl(H + 15),
        fromHsl(H + 30),
      ];
    case "triadic":
      return [
        c.hex(),
        fromHsl(H + 120),
        fromHsl(H + 240),
        fromHsl(H, Math.max(0, s - 0.3), Math.min(0.92, l + 0.25)),
        fromHsl(H + 120, Math.max(0, s - 0.3), Math.max(0.08, l - 0.25)),
      ];
    case "split-complementary":
      return [
        c.hex(),
        fromHsl(H + 150),
        fromHsl(H + 210),
        fromHsl(H, s, Math.min(0.92, l + 0.2)),
        fromHsl(H, s, Math.max(0.08, l - 0.25)),
      ];
    case "monochromatic":
      return chroma
        .scale([c.darken(2.2), c, c.brighten(2.2)])
        .mode("lab")
        .colors(5);
  }
}

export function colorDistance(a: string, b: string): number {
  try {
    return chroma.distance(a, b, "lab");
  } catch {
    return 100;
  }
}

/** 0-100 score: how close `a` is to nearest color in palette */
export function matchAccuracy(a: string, palette: string[]): number {
  if (!palette.length) return 0;
  const min = Math.min(...palette.map((p) => colorDistance(a, p)));
  // distance ~ 0 perfect, ~100+ very different
  const score = Math.max(0, 100 - min);
  return Math.round(score);
}

export function contrastRatio(a: string, b: string): number {
  try {
    return chroma.contrast(a, b);
  } catch {
    return 1;
  }
}

export function wcagLevel(ratio: number): "AAA" | "AA" | "AA Large" | "Fail" {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Fail";
}

export function readableOn(bg: string): "#000" | "#fff" {
  try {
    return chroma(bg).luminance() > 0.5 ? "#000" : "#fff";
  } catch {
    return "#fff";
  }
}

export function encodePaletteToQuery(colors: string[]): string {
  return colors.map((c) => safeHex(c).replace("#", "")).join(",");
}

export function decodePaletteFromQuery(q: string | null): string[] {
  if (!q) return [];
  return q
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => (s.startsWith("#") ? s : `#${s}`))
    .filter((s) => chroma.valid(s));
}

export { safeHex };
