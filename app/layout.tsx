import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "ChromaFit — Outfits from any color palette",
  description:
    "Pick a palette, get instantly curated outfits matched to your colors. Harmony rules, image extraction, and live shopping links.",
  metadataBase: new URL("https://chromafit.vercel.app"),
  openGraph: {
    title: "ChromaFit",
    description: "Design outfits from any palette.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-dvh bg-[var(--color-surface)] font-sans text-ink-900">
        <SiteHeader />
        {children}
        <footer className="border-t border-black/5 bg-[var(--color-surface)] px-6 py-10 text-center text-xs text-ink-400">
          <span className="font-display text-sm tracking-tight text-ink-600">ChromaFit</span>
          <p className="mt-2">Built with Next.js, Tailwind & a love of color.</p>
        </footer>
      </body>
    </html>
  );
}
