"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/data";
const CartContext = createContext<{ items: Product[]; add: (p: Product) => void; buyNow: (p: Product) => void; remove: (slug: string) => void; removeAll: (slug: string) => void; hydrated: boolean }>({ items: [], add: () => {}, buyNow: () => {}, remove: () => {}, removeAll: () => {}, hydrated: false });
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("godarodi-cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {
      window.localStorage.removeItem("godarodi-cart");
    } finally {
      setHydrated(true);
    }
  }, []);
  useEffect(() => { if (hydrated) window.localStorage.setItem("godarodi-cart", JSON.stringify(items)); }, [items, hydrated]);
  const buyNow = (product: Product) => setItems(old => { const next = [...old, product]; window.localStorage.setItem("godarodi-cart", JSON.stringify(next)); return next; });
  return <CartContext.Provider value={{ items, hydrated, add: p => setItems(old => [...old, p]), buyNow, remove: slug => setItems(old => { const i = old.findIndex(p => p.slug === slug); return i < 0 ? old : [...old.slice(0, i), ...old.slice(i + 1)]; }), removeAll: slug => setItems(old => old.filter(p => p.slug !== slug)) }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
