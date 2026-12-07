"use client";
import Link from "next/link";
import { Instagram, Facebook, Mail } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
export default function Footer() {
  const { t } = useLanguage();
  return <footer><div className="footer-landscape"><span>గోదావరి</span></div><div className="footer-grid"><div><div className="logo footer-logo"><span>గో</span><b>GODARODI<br /><i>RUSULU</i></b></div><p>{t.footer.line}</p><div className="socials"><Instagram /><Facebook /><Mail /></div></div><div><h4>{t.footer.links}</h4><Link href="/shop">{t.nav.shop}</Link><Link href="/about">{t.nav.about}</Link><Link href="/contact">{t.nav.contact}</Link><Link href="/shipping-policy">Shipping policy</Link></div></div><div className="footer-bottom">© 2025 Godarodi Rusulu <span>Crafted with tradition · Privacy · Terms</span></div></footer>;
}
