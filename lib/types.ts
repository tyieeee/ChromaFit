export type Category =
  | "Outerwear"
  | "Top"
  | "Bottoms"
  | "Shoes"
  | "Accessories";

export const CATEGORIES: Category[] = [
  "Outerwear",
  "Top",
  "Bottoms",
  "Shoes",
  "Accessories",
];

export type Gender = "men" | "women" | "unisex";

export const GENDERS: Gender[] = ["men", "women", "unisex"];

export interface OutfitItem {
  id: string;
  title: string;
  category: Category;
  imageUrl: string;
  sourceUrl: string;
  domain: string;
  dominantColor: string;
  /** Full set of clothing colors visible in the look (used for palette matching). */
  colors: string[];
  gender: Gender;
  /** 0–100 — how well the photo's clothing colors match the user's palette. */
  matchScore?: number;
  price?: string;
}

export interface OutfitSet {
  id: string;
  name: string;
  items: OutfitItem[];
}
