import { NextResponse } from "next/server";
import { fallbackImagesForCategory } from "@/lib/mock-outfits";
import type { Category } from "@/lib/types";

export const runtime = "edge";

interface SearchItem {
  title: string;
  imageUrl: string;
  sourceUrl: string;
  domain: string;
}

const VALID_CATEGORIES: Category[] = [
  "Outerwear",
  "Top",
  "Bottoms",
  "Shoes",
  "Accessories",
];

function appendAffiliateTag(url: string): string {
  const tag = process.env.NEXT_PUBLIC_AFFILIATE_TAG;
  if (!tag) return url;
  try {
    const u = new URL(url);
    u.searchParams.set("tag", tag);
    return u.toString();
  } catch {
    return url;
  }
}

async function googleCustomSearch(
  q: string,
  apiKey: string,
  cx: string
): Promise<SearchItem[]> {
  const url = new URL("https://www.googleapis.com/customsearch/v1");
  url.searchParams.set("key", apiKey);
  url.searchParams.set("cx", cx);
  url.searchParams.set("q", q);
  url.searchParams.set("searchType", "image");
  url.searchParams.set("num", "8");
  url.searchParams.set("safe", "active");

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Google CSE: ${res.status}`);
  const json = (await res.json()) as {
    items?: {
      title?: string;
      link?: string;
      image?: { contextLink?: string };
      displayLink?: string;
    }[];
  };
  return (json.items ?? []).map((it) => ({
    title: it.title ?? "Untitled",
    imageUrl: it.link ?? "",
    sourceUrl: appendAffiliateTag(it.image?.contextLink ?? it.link ?? ""),
    domain: it.displayLink ?? "google.com",
  }));
}

async function serpapiSearch(q: string, key: string): Promise<SearchItem[]> {
  const url = new URL("https://serpapi.com/search.json");
  url.searchParams.set("engine", "google_shopping");
  url.searchParams.set("q", q);
  url.searchParams.set("api_key", key);

  const res = await fetch(url.toString(), { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`SerpAPI: ${res.status}`);
  const json = (await res.json()) as {
    shopping_results?: {
      title?: string;
      thumbnail?: string;
      link?: string;
      source?: string;
    }[];
  };
  return (json.shopping_results ?? []).slice(0, 10).map((it) => ({
    title: it.title ?? "Untitled",
    imageUrl: it.thumbnail ?? "",
    sourceUrl: appendAffiliateTag(it.link ?? ""),
    domain: it.source ?? "google.com",
  }));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const colorRaw = (searchParams.get("color") ?? "").replace("#", "").trim();
  const categoryParam = (searchParams.get("category") ?? "Top") as Category;
  const limit = Math.min(
    Number(searchParams.get("limit") ?? 8) || 8,
    16
  );

  const category = VALID_CATEGORIES.includes(categoryParam)
    ? categoryParam
    : "Top";
  const colorHex = /^[0-9a-fA-F]{6}$/.test(colorRaw) ? `#${colorRaw}` : "#000000";
  const query = `${category.toLowerCase()} fashion clothing ${colorHex}`;

  const googleKey = process.env.GOOGLE_API_KEY;
  const cx = process.env.SEARCH_ENGINE_ID;
  const serpKey = process.env.SERPAPI_KEY;

  try {
    let items: SearchItem[] = [];
    if (googleKey && cx) {
      items = await googleCustomSearch(query, googleKey, cx);
    } else if (serpKey) {
      items = await serpapiSearch(query, serpKey);
    } else {
      throw new Error("No search provider configured");
    }
    return NextResponse.json({
      ok: true,
      provider: googleKey ? "google" : "serpapi",
      query,
      color: colorHex,
      category,
      items: items.slice(0, limit),
    });
  } catch (err) {
    const fallback = fallbackImagesForCategory(category)
      .slice(0, limit)
      .map((f) => ({
        title: f.title,
        imageUrl: f.image,
        sourceUrl: appendAffiliateTag(
          `https://www.google.com/search?tbm=shop&q=${encodeURIComponent(
            `${f.title} ${colorHex}`
          )}`
        ),
        domain: f.domain,
      }));
    return NextResponse.json(
      {
        ok: false,
        error: err instanceof Error ? err.message : "search_failed",
        query,
        color: colorHex,
        category,
        items: fallback,
      },
      { status: 200 }
    );
  }
}
