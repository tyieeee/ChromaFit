"use client";
import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ChevronRight } from "lucide-react";

const PRODUCTS = [
  {
    id: 1,
    title: "ChromaFit Oversized Hoodie",
    price: "USD 89.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1640633364743-c15a0c8f1ec5?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#402626", "#1c1c1c"],
  },
  {
    id: 2,
    title: "ChromaFit Tech Pullover",
    price: "USD 116.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1772678595107-53de77ea6d2c?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#8c8c73", "#b9a78b"],
  },
  {
    id: 3,
    title: "ChromaFit Cargo Jogger",
    price: "USD 95.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1763256433396-e088d31cabd4?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#404040", "#6b6b6b"],
  },
  {
    id: 4,
    title: "ChromaFit Quarter Zip",
    price: "USD 108.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1733392226806-876e2fdee027?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#f5f5f0", "#262626"],
  },
  {
    id: 5,
    title: "ChromaFit Training Tee",
    price: "USD 54.00",
    tag: "Summer",
    image: "https://images.unsplash.com/photo-1682397125309-56077754235d?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#f3f3f3"],
  },
  {
    id: 6,
    title: "ChromaFit Camo Jacket",
    price: "USD 135.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1772450235997-19f4ee3ca964?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#0c400c", "#3a4d3a"],
  },
  {
    id: 7,
    title: "ChromaFit Knit Crewneck",
    price: "USD 79.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1595828202173-0da4e8ff73a0?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#8c7359", "#e8d4b0"],
  },
  {
    id: 8,
    title: "ChromaFit Puffer Vest",
    price: "USD 142.00",
    tag: "Winter",
    image: "https://images.unsplash.com/photo-1620831240896-205fd0f7b4bf?auto=format&fit=crop&w=600&h=800&q=80",
    colors: ["#262640", "#f5f5f0"],
  },
];

export function LandingProductGrid() {
  return (
    <section className="py-12 sm:py-20">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-10 flex items-start justify-between">
          <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink-400">New Arrival</span>
          <Link href="/studio" className="text-[11px] font-medium uppercase tracking-[0.15em] text-ink-400 transition-colors hover:text-ink-900">
            All Brands
          </Link>
        </div>

        {/* Headline */}
        <h2 className="mb-12 text-center font-sans text-[clamp(1.8rem,5vw,3.5rem)] font-extrabold leading-[1.1] tracking-tight">
          FRESH FITS FOR YOUR{" "}
          <br className="hidden sm:block" />
          <span className="italic">NEXT</span> PALETTE!
        </h2>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 sm:gap-5"
        >
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link
                href={`/outfits?colors=${product.colors.map((c) => c.replace("#", "")).join(",")}`}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-200/40">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    sizes="(max-width:640px) 50vw,(max-width:1024px) 33vw,25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />

                  {/* Tag + Heart — top bar */}
                  <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-700 backdrop-blur">
                      {product.tag}
                    </span>
                    <button className="grid h-8 w-8 place-items-center rounded-full bg-white/80 text-ink-500 backdrop-blur transition-colors hover:text-red-500">
                      <Heart className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Bottom info overlay */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/50 via-black/20 to-transparent p-4 pt-12">
                    <div>
                      <p className="text-[12px] font-semibold leading-tight text-white">{product.title}</p>
                      <p className="mt-0.5 text-[11px] text-white/70">{product.price}</p>
                    </div>
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 backdrop-blur">
                      <ChevronRight className="h-3.5 w-3.5 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <Link
            href="/studio"
            className="rounded-full bg-ink-900 px-8 py-3.5 text-[12px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-ink-700"
          >
            Open Palette Studio
          </Link>
        </div>
      </div>
    </section>
  );
}
