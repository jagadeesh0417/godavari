"use client";
import Link from "next/link";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { useLanguage } from "./LanguageProvider";
export default function Header() {
  const { lang, setLang, t } = useLanguage(); const { items } = useCart(); const [open, setOpen] = useState(false);
  const links = [[t.nav.home, "/"], [t.nav.shop, "/shop"], [t.nav.about, "/about"], [t.nav.contact, "/contact"]];
  return <><div className="announcement">Free shipping on orders above ₹999 <span>✦</span> Made with love in the Godavari delta</div><header className="header"><Link href="/" className="logo"><span>గో</span><b>GODARODI<br /><i>RUSULU</i></b></Link><nav>{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><div className="header-actions"><button aria-label="Search"><Search size={19} /></button><button className="lang" onClick={() => setLang(lang === "en" ? "te" : "en")}>{lang === "en" ? "EN" : "తెలుగు"}</button><Link href="/cart" className="cart-link" aria-label={t.common.cart}><ShoppingBag size={20} /><small>{items.length}</small></Link><button className="menu-toggle" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></header>{open && <div className="mobile-menu">{links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href}>{label}</Link>)}</div>}</>;
}
