"use client";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
import type { Product } from "@/lib/data";
export default function ProductCard({ product }: { product: Product }) {
  const { lang, t } = useLanguage(); const { add, buyNow } = useCart();
  const handleBuyNow = () => { buyNow(product); window.location.href = "/checkout"; };
  return <article className="product-card"><Link href={`/product/${product.slug}`} className="product-image" style={{ background: product.accent }}><img src={product.images.studio} alt={`${product.name[lang]} studio product image`} loading="lazy" /><span className="view-icon"><ArrowUpRight size={18} /></span></Link><div className="product-info"><p className="eyebrow">{product.category[lang]}</p><Link href={`/product/${product.slug}`}><h3>{product.name[lang]}</h3></Link><div className="product-bottom"><strong>From ₹{product.price}</strong><div className="product-actions"><button onClick={() => add(product)} aria-label={t.common.add}><Plus size={16} /> <span>{t.common.add}</span></button><button className="buy-now-small" onClick={handleBuyNow}>Buy now</button></div></div></div></article>;
}
