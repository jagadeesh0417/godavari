"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/data";
const CartContext = createContext<{ items: Product[]; add: (p: Product) => void; remove: (slug: string) => void; removeAll: (slug: string) => void }>({ items: [], add: () => {}, remove: () => {}, removeAll: () => {} });
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Product[]>([]);
  useEffect(() => { const saved = window.localStorage.getItem("godarodi-cart"); if (saved) setItems(JSON.parse(saved)); }, []);
  useEffect(() => { window.localStorage.setItem("godarodi-cart", JSON.stringify(items)); }, [items]);
  return <CartContext.Provider value={{ items, add: p => setItems(old => [...old, p]), remove: slug => setItems(old => { const i = old.findIndex(p => p.slug === slug); return i < 0 ? old : [...old.slice(0, i), ...old.slice(i + 1)]; }), removeAll: slug => setItems(old => old.filter(p => p.slug !== slug)) }}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
