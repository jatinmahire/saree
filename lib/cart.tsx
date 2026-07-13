"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getSaree, type Saree } from "./products";

export type CartLine = { id: string; qty: number };

type CartContextValue = {
  lines: CartLine[];
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  items: { saree: Saree; qty: number }[];
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "ambika-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // corrupted storage — start with an empty cart
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, loaded]);

  const value = useMemo<CartContextValue>(() => {
    const items = lines
      .map((l) => ({ saree: getSaree(l.id), qty: l.qty }))
      .filter((x): x is { saree: Saree; qty: number } => Boolean(x.saree));
    return {
      lines,
      add: (id, qty = 1) =>
        setLines((prev) => {
          const existing = prev.find((l) => l.id === id);
          if (existing) {
            return prev.map((l) => (l.id === id ? { ...l, qty: l.qty + qty } : l));
          }
          return [...prev, { id, qty }];
        }),
      remove: (id) => setLines((prev) => prev.filter((l) => l.id !== id)),
      setQty: (id, qty) =>
        setLines((prev) =>
          qty <= 0 ? prev.filter((l) => l.id !== id) : prev.map((l) => (l.id === id ? { ...l, qty } : l))
        ),
      clear: () => setLines([]),
      count: items.reduce((n, x) => n + x.qty, 0),
      items,
      total: items.reduce((n, x) => n + x.saree.price * x.qty, 0),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
