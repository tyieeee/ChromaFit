import type { Category, Gender, OutfitItem, OutfitSet } from "./types";
import { matchAccuracy } from "./colors";

// ---------------------------------------------------------------------------
// Curated full-body editorial outfit photos from Unsplash.
// Each entry is one complete look on a model. The `colors` array lists the
// dominant CLOTHING colors visible in the photo (typically 2–3) — these are
// what we match against the user's palette so picks visibly contain the
// chosen colors.
// ---------------------------------------------------------------------------

interface PoolEntry {
  /** Unsplash photo slug, e.g. "photo-1640633364743-c15a0c8f1ec5". */
  img: string;
  title: string;
  category: Category;
  gender: Gender;
  /** Clothing colors actually visible in the look (top, bottom, accent). */
  colors: string[];
}

const POOL: PoolEntry[] = [
  // --- WOMEN -------------------------------------------------------------
  { img: "photo-1733392226806-876e2fdee027", title: "White Shirt · Tailored Black", category: "Top", gender: "women", colors: ["#f3f3f3", "#0e0e10"] },
  { img: "photo-1677112370362-3fb04e14c08c", title: "Crisp White Blouse", category: "Top", gender: "women", colors: ["#f3f3f3", "#0e0e10", "#d9d9d9"] },
  { img: "photo-1594638829279-fa8c155cefac", title: "White Shirt · Field", category: "Top", gender: "women", colors: ["#f3f3f3", "#0e0e10"] },
  { img: "photo-1595828202173-0da4e8ff73a0", title: "Linen Shirt · Earth", category: "Top", gender: "women", colors: ["#f3f3f3", "#8c7359"] },
  { img: "photo-1620831240896-205fd0f7b4bf", title: "White Shirt · Indigo Denim", category: "Top", gender: "women", colors: ["#f3f3f3", "#3a4d6b"] },
  { img: "photo-1682397125309-56077754235d", title: "Skirt + Boots · Cream", category: "Bottoms", gender: "women", colors: ["#f3f3f3", "#0e0e10"] },
  { img: "photo-1775754787092-5dac079630db", title: "Striped Dress · White", category: "Bottoms", gender: "women", colors: ["#f3f3f3", "#3a4d6b"] },
  { img: "photo-1766193234484-bb34891e556a", title: "Bell-bottom Denim", category: "Bottoms", gender: "women", colors: ["#3a4d6b", "#8c8c8c"] },
  { img: "photo-1763256433396-e088d31cabd4", title: "Wide Trousers · Charcoal", category: "Bottoms", gender: "women", colors: ["#404040", "#0e0e10"] },
  { img: "photo-1751385433151-6891a6e80971", title: "Tailored Pants · Slate", category: "Bottoms", gender: "women", colors: ["#404040", "#1a1a1a"] },
  { img: "photo-1763256433081-b7bc58a71f60", title: "Linen Pants · Sage", category: "Bottoms", gender: "women", colors: ["#a6a68c", "#7a8b6a"] },
  { img: "photo-1640633364743-c15a0c8f1ec5", title: "Layered Editorial · Wine", category: "Outerwear", gender: "women", colors: ["#7d2a2a", "#402626"] },
  { img: "photo-1640633368178-7b461c9fcad7", title: "Black Hat · Cognac", category: "Outerwear", gender: "women", colors: ["#0e0e10", "#a0522d"] },
  { img: "photo-1776409670989-e1dd3e7c663e", title: "Cropped Pink Jacket", category: "Outerwear", gender: "women", colors: ["#e8a0b0", "#0e0e10"] },
  { img: "photo-1762343944518-bb23beeaaa8b", title: "Denim Jacket · Stone", category: "Outerwear", gender: "women", colors: ["#3a4d6b", "#a6a6a6"] },
  { img: "photo-1581450806637-c205e5077115", title: "Black Leather Jacket", category: "Outerwear", gender: "women", colors: ["#0e0e10", "#1a1a1a"] },
  { img: "photo-1759250578307-c6257903ce5c", title: "Yellow Jumpsuit", category: "Shoes", gender: "women", colors: ["#d4af37", "#595926"] },
  { img: "photo-1685463897746-652ed3f4dd96", title: "Walking Look · Stone", category: "Shoes", gender: "women", colors: ["#a6a6a6", "#1a1a1a"] },
  { img: "photo-1685463895453-763998e1bb52", title: "Sidewalk Look · Cream", category: "Shoes", gender: "women", colors: ["#c0c0c0", "#7d3a2a"] },
  { img: "photo-1656225726090-143f9eb085c8", title: "Garden Stroll · Green", category: "Shoes", gender: "women", colors: ["#0c400c", "#a6a68c"] },
  { img: "photo-1694978434834-060ea9726ff2", title: "Field Look · Olive", category: "Shoes", gender: "women", colors: ["#404026", "#a6a68c"] },
  { img: "photo-1640633364557-11449f5441fd", title: "Scarf Detail · Wine", category: "Accessories", gender: "women", colors: ["#7d2a2a", "#260c0c"] },
  { img: "photo-1662577327953-bc36d3843e98", title: "Editorial Pose · Cream", category: "Accessories", gender: "women", colors: ["#d9d9d9", "#a06b4a"] },
  { img: "photo-1728485303248-579dfddc0c59", title: "Gold Hour · Saffron", category: "Accessories", gender: "women", colors: ["#f3c026", "#1a1a1a"] },
  { img: "photo-1633614025929-fb24e9765cb5", title: "Sidewalk · Smoke", category: "Accessories", gender: "women", colors: ["#737373", "#1a1a1a"] },
  { img: "photo-1765930863446-7ec401d9748d", title: "Tank · Powder Blue", category: "Top", gender: "women", colors: ["#a6c0c0", "#3a4d6b"] },

  // --- MEN ----------------------------------------------------------------
  { img: "photo-1581382575646-a4d90bb53a4a", title: "Gray Suit · Black Pants", category: "Top", gender: "men", colors: ["#a6a6a6", "#0e0e10"] },
  { img: "photo-1520013135029-3c324dc527a0", title: "Gray Shirt + Coat", category: "Top", gender: "men", colors: ["#a6a6a6", "#737373"] },
  { img: "photo-1597726342829-e3e787b22451", title: "White Tee · Patterned", category: "Top", gender: "men", colors: ["#f3f3f3", "#1a1a1a", "#59738c"] },
  { img: "photo-1651489041505-e40d2d9e0979", title: "White Jacket · Black Pants", category: "Top", gender: "men", colors: ["#f3f3f3", "#0e0e10"] },
  { img: "photo-1647580425149-ba9c6d8dd53e", title: "Blue Suit · White Shoes", category: "Bottoms", gender: "men", colors: ["#3a4d6b", "#f5f5f0"] },
  { img: "photo-1614468501048-adf61fb00889", title: "Blue Suit · Dress Pants", category: "Bottoms", gender: "men", colors: ["#3a4d6b", "#0e0e10"] },
  { img: "photo-1583445326063-d23a0e270825", title: "Gray Blazer · Black Shorts", category: "Bottoms", gender: "men", colors: ["#a6a6a6", "#1a1a1a"] },
  { img: "photo-1601593199955-4d3c9f219c82", title: "Black Suit · Earth Road", category: "Bottoms", gender: "men", colors: ["#0e0e10", "#8c7359"] },
  { img: "photo-1764593008609-f14c9e4edfa1", title: "Brown Corduroy + Tie", category: "Outerwear", gender: "men", colors: ["#594026", "#a68c73"] },
  { img: "photo-1772678595107-53de77ea6d2c", title: "Checkered Suit · Olive", category: "Outerwear", gender: "men", colors: ["#8c8c73", "#594026"] },
  { img: "photo-1622131526860-72dee89ff68b", title: "Black Leather · Gray Pants", category: "Outerwear", gender: "men", colors: ["#0e0e10", "#737373"] },
  { img: "photo-1598798918315-e954298ef4cb", title: "Black Leather · Denim", category: "Outerwear", gender: "men", colors: ["#0e0e10", "#3a4d6b"] },
  { img: "photo-1772450235997-19f4ee3ca964", title: "Green Outfit · Garden", category: "Outerwear", gender: "men", colors: ["#0c400c", "#3a4d3a"] },
  { img: "photo-1539768852918-8036784cd85c", title: "Long Wool Coat", category: "Outerwear", gender: "men", colors: ["#1a1a1a", "#262626"] },
  { img: "photo-1610587143931-ac96b8989b19", title: "Black Jacket · Gray Pants", category: "Shoes", gender: "men", colors: ["#0e0e10", "#737373"] },
  { img: "photo-1619396848164-69e3767535fd", title: "Gray Jacket · Black Pants", category: "Shoes", gender: "men", colors: ["#a6a6a6", "#0e0e10"] },
  { img: "photo-1610892872758-72ac51989213", title: "Black Jacket · Brick Floor", category: "Shoes", gender: "men", colors: ["#0e0e10", "#a06b4a"] },
  { img: "photo-1518529762942-d744cc08fef3", title: "Editorial · Studio Black", category: "Shoes", gender: "men", colors: ["#0e0e10", "#262626"] },
  { img: "photo-1644491377282-774583948ce6", title: "Bridge Look · Slate Blue", category: "Shoes", gender: "men", colors: ["#c0c0d9", "#a6a6a6"] },
  { img: "photo-1585282283404-5746976762b5", title: "Brown Leather · Field", category: "Shoes", gender: "men", colors: ["#a06b4a", "#d9d9d9"] },
  { img: "photo-1633081058120-7c62eb0bed18", title: "Suit · Pink Backdrop", category: "Accessories", gender: "men", colors: ["#1a1a1a", "#f3d9d9"] },
  { img: "photo-1743097765281-b9475ec91845", title: "Casual · Brick Wall", category: "Accessories", gender: "men", colors: ["#0c2626", "#a06b4a"] },
  { img: "photo-1743013175972-c361c676293c", title: "Wet Street Look", category: "Accessories", gender: "men", colors: ["#262626", "#1a1a1a"] },
  { img: "photo-1577471444692-4e7c23b51ce4", title: "Teal Coat · Cars", category: "Accessories", gender: "men", colors: ["#405959", "#0e0e10"] },
  { img: "photo-1678382998481-cf2c113493d2", title: "Suited · Smoke Wall", category: "Accessories", gender: "men", colors: ["#a6a6a6", "#7d2a2a"] },
];

// ---------------------------------------------------------------------------
// Color matching
// ---------------------------------------------------------------------------

/**
 * Score a photo against the user's palette. We compute, for every palette
 * color, the BEST `matchAccuracy` against any of the photo's clothing colors,
 * then average the results. This rewards photos that visibly contain
 * multiple of the chosen colors at once.
 */
function scorePhoto(photoColors: string[], palette: string[]): number {
  if (!palette.length || !photoColors.length) return 0;
  const perPaletteColor = palette.map((p) =>
    Math.max(...photoColors.map((c) => matchAccuracy(c, [p])))
  );
  return Math.round(
    perPaletteColor.reduce((a, b) => a + b, 0) / perPaletteColor.length
  );
}

const buildUrl = (img: string) => {
  const host = img.startsWith("premium_photo-")
    ? "plus.unsplash.com"
    : "images.unsplash.com";
  return `https://${host}/${img}?auto=format&fit=crop&w=900&h=1200&q=80`;
};

const googleShoppingUrl = (title: string, hex: string) =>
  `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
    `${title} ${hex}`
  )}`;

function toItem(p: PoolEntry, palette: string[]): OutfitItem {
  const matchScore = scorePhoto(p.colors, palette);
  return {
    id: `${p.gender}-${p.category}-${p.img}`,
    title: p.title,
    category: p.category,
    imageUrl: buildUrl(p.img),
    sourceUrl: googleShoppingUrl(p.title, palette[0] ?? "#000000"),
    domain: "unsplash.com",
    dominantColor: p.colors[0],
    colors: p.colors,
    gender: p.gender,
    matchScore,
  };
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface BuildOptions {
  /** Filter by gender. "all" or undefined keeps everyone. */
  gender?: Gender | "all";
  /** Number of "Look" sets to assemble. */
  count?: number;
}

/**
 * Build outfit sets that visibly match the user's palette.
 * Each set contains 5 photos picked from different categories so a "Look"
 * still feels like a curated capsule (Outerwear/Top/Bottoms/Shoes/Accessories).
 */
export function buildMockOutfits(
  palette: string[],
  countOrOptions: number | BuildOptions = 5,
  maybeGender?: Gender | "all"
): OutfitSet[] {
  // Backwards-compatible signature: buildMockOutfits(palette, count)
  const opts: BuildOptions =
    typeof countOrOptions === "number"
      ? { count: countOrOptions, gender: maybeGender ?? "all" }
      : { count: 5, gender: "all", ...countOrOptions };

  const count = opts.count ?? 5;
  const gender = opts.gender ?? "all";

  const filtered = POOL.filter(
    (p) => gender === "all" || p.gender === gender || p.gender === "unisex"
  );

  // Score every entry once.
  const scored = filtered
    .map((p) => ({ entry: p, item: toItem(p, palette) }))
    .sort((a, b) => (b.item.matchScore ?? 0) - (a.item.matchScore ?? 0));

  // Bucket by category so each Look gets 1 of each (when available).
  const byCategory: Record<Category, typeof scored> = {
    Outerwear: [],
    Top: [],
    Bottoms: [],
    Shoes: [],
    Accessories: [],
  };
  for (const s of scored) byCategory[s.entry.category].push(s);

  const sets: OutfitSet[] = [];
  for (let i = 0; i < count; i++) {
    const used = new Set<string>();
    const items: OutfitItem[] = [];
    for (const cat of ["Outerwear", "Top", "Bottoms", "Shoes", "Accessories"] as Category[]) {
      const candidates = byCategory[cat];
      if (!candidates.length) continue;
      // Round-robin through ranked candidates so each set surfaces a different
      // top-match while still respecting the palette ordering.
      const choice =
        candidates.find((c) => !used.has(c.entry.img)) ??
        candidates[i % candidates.length];
      used.add(choice.entry.img);
      items.push(choice.item);
    }
    if (!items.length) break;
    const avg = Math.round(
      items.reduce((acc, it) => acc + (it.matchScore ?? 0), 0) / items.length
    );
    sets.push({
      id: `set-${gender}-${i}`,
      name: `Look ${String.fromCharCode(65 + i)} · ${avg}% match`,
      items,
    });
  }
  return sets;
}

/**
 * Flat list of outfits sorted by palette match (used for non-set views and
 * for the Outfits gallery filter).
 */
export function buildOutfitGallery(
  palette: string[],
  gender: Gender | "all" = "all"
): OutfitItem[] {
  return POOL.filter(
    (p) => gender === "all" || p.gender === gender || p.gender === "unisex"
  )
    .map((p) => toItem(p, palette))
    .sort((a, b) => (b.matchScore ?? 0) - (a.matchScore ?? 0));
}

export function fallbackImagesForCategory(category: Category) {
  return POOL.filter((p) => p.category === category).map((p) => ({
    title: p.title,
    image: buildUrl(p.img),
    color: p.colors[0],
    domain: "unsplash.com",
  }));
}
