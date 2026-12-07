"use client";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { whatsappUrl } from "@/lib/whatsapp";
export default function WhatsAppButton() {
  const { t } = useLanguage();
  return <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label={t.common.whatsapp} className="whatsapp"><MessageCircle size={25} fill="currentColor" /><span>{t.common.whatsapp}</span></a>;
}
