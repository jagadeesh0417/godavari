"use client";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
export default function WhatsAppButton() {
  const { t } = useLanguage();
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
  const href = phone ? `https://wa.me/${phone}?text=${encodeURIComponent("Hello Godarodi Rusulu, I would like to know more.")}` : "#contact";
  return <a href={href} target={phone ? "_blank" : undefined} rel="noreferrer" aria-label={t.common.whatsapp} className="whatsapp"><MessageCircle size={25} fill="currentColor" /><span>{t.common.whatsapp}</span></a>;
}
