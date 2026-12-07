import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { LanguageProvider } from "@/components/LanguageProvider";
import { CartProvider } from "@/components/CartProvider";
export const metadata: Metadata = { title: "Godarodi Rusulu | A taste of home", description: "Traditional Godavari homemade pickles, podis and sweets." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><LanguageProvider><CartProvider><Header /><main>{children}</main><Footer /><WhatsAppButton /></CartProvider></LanguageProvider></body></html>;
}
