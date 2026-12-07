"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
export default function ShopPage() {
  const { lang, t } = useLanguage(); const [query, setQuery] = useState(""); const [filter, setFilter] = useState("All"); const [sort, setSort] = useState("featured");
  const filters = ["All", "Chicken Pickles", "Mutton Pickles", "Prawn Pickles", "Fish Pickles", "Podi Varieties", "Traditional Sweets", "Special Items", "Snacks"];
  const shown = useMemo(() => {
    const result = products.filter(p => (filter === "All" || p.category.en === filter) && p.name.en.toLowerCase().includes(query.toLowerCase()));
    return [...result].sort((a, b) => sort === "price-low" ? a.price - b.price : sort === "price-high" ? b.price - a.price : sort === "name" ? a.name.en.localeCompare(b.name.en) : products.indexOf(a) - products.indexOf(b));
  }, [filter, query, sort]);
  return <><div className="page-banner shop-banner"><div><p className="eyebrow light">From the Godavari, with love</p><h1>Our <i>pantry</i></h1><p>Pickles, podis and sweets made for happy rice.</p></div><img src="/images/banners/Godavari%20Riverside%20Pickle%20Market.png" alt="Godavari riverside pickle market" /></div><section className="section shop-layout"><aside><p className="eyebrow">Browse by</p>{filters.map(f => <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f === "All" ? t.common.all : lang === "te" ? products.find(p => p.category.en === f)?.category.te || f : f}</button>)}</aside><div className="shop-results"><div className="shop-toolbar"><span>{shown.length} {lang === "te" ? "ఉత్పత్తులు" : "products"}</span><div className="shop-controls"><label><Search size={17} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder={t.common.search} /></label><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option></select></div></div><div className="product-grid">{shown.map(p => <Reveal key={p.slug}><ProductCard product={p} /></Reveal>)}</div></div></section></>;
}
