"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SavedPalette {
  id: string;
  name: string;
  colors: string[];
  savedAt: number;
}

interface PaletteState {
  current: string[];
  saved: SavedPalette[];
  setCurrent: (colors: string[]) => void;
  addColor: (hex: string) => void;
  removeColor: (index: number) => void;
  updateColor: (index: number, hex: string) => void;
  savePalette: (name?: string) => void;
  removeSaved: (id: string) => void;
  clearCurrent: () => void;
}

export const usePaletteStore = create<PaletteState>()(
  persist(
    (set, get) => ({
      current: ["#0e0e10", "#b9a78b", "#e8d4b0", "#7d2a2a", "#f5f5f0"],
      saved: [],
      setCurrent: (colors) => set({ current: colors.slice(0, 8) }),
      addColor: (hex) =>
        set((s) => ({ current: [...s.current, hex].slice(0, 8) })),
      removeColor: (index) =>
        set((s) => ({ current: s.current.filter((_, i) => i !== index) })),
      updateColor: (index, hex) =>
        set((s) => ({
          current: s.current.map((c, i) => (i === index ? hex : c)),
        })),
      savePalette: (name) => {
        const colors = get().current;
        if (!colors.length) return;
        const entry: SavedPalette = {
          id: `${Date.now()}`,
          name: name || `Palette ${get().saved.length + 1}`,
          colors,
          savedAt: Date.now(),
        };
        set((s) => ({ saved: [entry, ...s.saved].slice(0, 24) }));
      },
      removeSaved: (id) =>
        set((s) => ({ saved: s.saved.filter((p) => p.id !== id) })),
      clearCurrent: () => set({ current: [] }),
    }),
    { name: "chromafit-palette" }
  )
);
