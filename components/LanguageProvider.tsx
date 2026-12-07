"use client";
import { createContext, useContext, useEffect, useState } from "react";
import en from "@/messages/en.json";
import te from "@/messages/te.json";
import type { Lang } from "@/lib/data";
const translations = { en, te };
type Translation = typeof en;
const Context = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Translation }>({ lang: "en", setLang: () => {}, t: en });
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => { const saved = window.localStorage.getItem("godarodi-language") as Lang | null; if (saved) setLangState(saved); }, []);
  const setLang = (value: Lang) => { setLangState(value); window.localStorage.setItem("godarodi-language", value); };
  return <Context.Provider value={{ lang, setLang, t: translations[lang] }}>{children}</Context.Provider>;
}
export const useLanguage = () => useContext(Context);
