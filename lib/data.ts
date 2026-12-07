export type Lang = "en" | "te";
export type Variant = { weight: string; price: number | null; label?: string };
export type Product = { slug: string; name: { en: string; te: string }; category: { en: string; te: string }; price: number; variants: Variant[]; image: string; images: { studio: string; bananaLeaf: string }; accent: string; description: { en: string; te: string } };

const v = (values: [string, number | null][]) => values.map(([weight, price]) => ({ weight, price }));
const product = (slug: string, name: string, category: string, variants: Variant[], _image: string, accent: string, te = name, assetSlug = slug): Product => ({
  slug, name: { en: name, te }, category: { en: category, te: category === "Podi Varieties" ? "పొడి రకాలు" : category === "Special Items" ? "ప్రత్యేక వంటకాలు" : category === "Traditional Sweets" ? "సంప్రదాయ స్వీట్లు" : category === "Snacks" ? "స్నాక్స్" : category },
  price: variants.find(item => item.price !== null)?.price || 0, variants, image: `/${assetSlug}/${assetSlug}-studio.webp`, images: { studio: `/${assetSlug}/${assetSlug}-studio.webp`, bananaLeaf: `/${assetSlug}/${assetSlug}-banana-leaf.webp` }, accent,
  description: { en: "A traditional Godavari recipe made in small batches with care.", te: "గోదావరి సంప్రదాయ రుచితో, చిన్న బ్యాచ్‌లలో ప్రేమగా తయారు చేసిన వంటకం." }
});

export const products: Product[] = [
  product("chicken-pickle-with-bone", "Chicken Pickle (With Bone)", "Chicken Pickles", v([["100g", null], ["250g", 249], ["500g", 499], ["1kg", 999]]), "/images/products/chicken.svg", "#8F171B", "చికెన్ పచ్చడి (ఎముకతో)"),
  product("chicken-boneless-pickle", "Chicken Boneless Pickle", "Chicken Pickles", v([["100g", null], ["250g", 299], ["500g", 599], ["1kg", 1199]]), "/images/products/chicken.svg", "#8F171B", "బోన్‌లెస్ చికెన్ పచ్చడి"),
  product("chicken-gongura-boneless", "Chicken Gongura Boneless", "Chicken Pickles", v([["100g", null], ["250g", 310], ["500g", 625], ["1kg", 1249]]), "/images/products/chicken.svg", "#8F171B", "చికెన్ గోంగూర బోన్‌లెస్"),
  product("chicken-thokku", "Chicken Thokku", "Chicken Pickles", v([["100g", null], ["250g", 349], ["500g", 699], ["1kg", 1399]]), "/images/products/chicken.svg", "#8F171B", "చికెన్ తొక్కు"),
  product("mutton-pickle-with-bone", "Mutton Pickle (With Bone)", "Mutton Pickles", v([["100g", null], ["250g", 499], ["500g", 999], ["1kg", 1999]]), "/images/products/mutton.svg", "#681416", "మటన్ పచ్చడి (ఎముకతో)"),
  product("mutton-gongura-with-bone", "Mutton Gongura (With Bone)", "Mutton Pickles", v([["100g", null], ["250g", 510], ["500g", 1025], ["1kg", 2049]]), "/images/products/mutton.svg", "#681416", "మటన్ గోంగూర (ఎముకతో)"),
  product("mutton-boneless-pickle", "Mutton Boneless Pickle", "Mutton Pickles", v([["100g", null], ["250g", 600], ["500g", 1199], ["1kg", 2399]]), "/images/products/mutton.svg", "#681416", "బోన్‌లెస్ మటన్ పచ్చడి"),
  product("prawn-pickle-medium", "Prawn Pickle (Medium)", "Prawn Pickles", v([["100g", null], ["250g", 399], ["500g", 799], ["1kg", 1599]]), "/images/products/prawn.svg", "#D99B2B", "రొయ్యల పచ్చడి (మీడియం)"),
  product("prawn-gongura-pickle", "Prawn Gongura Pickle", "Prawn Pickles", v([["100g", null], ["250g", 410], ["500g", 825], ["1kg", 1649]]), "/images/products/prawn.svg", "#D99B2B", "రొయ్యల గోంగూర పచ్చడి"),
  product("fish-pickle", "Fish Pickle", "Fish Pickles", v([["100g", null], ["250g", 399], ["500g", 799], ["1kg", 1599]]), "/images/products/prawn.svg", "#D99B2B", "చేపల పచ్చడి"),
  product("karvepaku-podi", "Karvepaku Podi", "Podi Varieties", v([["100g", 99], ["250g", 249], ["500g", 399], ["1kg", 749]]), "/images/products/podi.svg", "#123F24", "కరివేపాకు పొడి"),
  product("nalla-karam", "Nalla Karam", "Podi Varieties", v([["100g", 99], ["250g", 249], ["500g", 399], ["1kg", 749]]), "/images/products/podi.svg", "#123F24", "నల్ల కారం"),
  product("kandi-podi", "Kandi Podi", "Podi Varieties", v([["100g", 99], ["250g", 249], ["500g", 399], ["1kg", 749]]), "/images/products/podi.svg", "#123F24", "కంది పొడి"),
  product("pudhina-podi", "Pudhina Podi", "Podi Varieties", v([["100g", 99], ["250g", 249], ["500g", 399], ["1kg", 749]]), "/images/products/podi.svg", "#123F24", "పుదీనా పొడి"),
  product("any-podi", "Any Podi", "Podi Varieties", v([["100g", 99], ["250g", 249], ["500g", 399], ["1kg", 749]]), "/images/products/podi.svg", "#123F24", "ఏదైనా పొడి"),
  product("dry-fruit-laddu", "Dry Fruit Laddu", "Special Items", v([["100g", null], ["250g", 249], ["500g", 499], ["1kg", 999]]), "/images/products/sweet.svg", "#F4C51A", "డ్రై ఫ్రూట్ లడ్డు"),
  product("ghee-ariselu", "Ghee Ariselu", "Traditional Sweets", v([["100g", null], ["250g", 199], ["500g", 349], ["1kg", 649]]), "/images/products/sweet.svg", "#F4C51A", "నెయ్యి అరిసెలు"),
  product("putharekulu-10-pieces", "Putharekulu (10 pieces)", "Traditional Sweets", [{ weight: "100g", price: null }, { weight: "250g", price: null }, { weight: "500g", price: null }, { weight: "1kg", price: 249, label: "₹249 per pack" }], "/images/products/sweet.svg", "#F4C51A", "పూతరేకులు (10 ముక్కలు)", "putharekulu"),
  product("masala-kaju", "Masala Kaju", "Snacks", v([["100g", null], ["250g", 399], ["500g", 749], ["1kg", 1449]]), "/images/products/kaju.svg", "#42251B", "మసాలా కాజు")
];

export const categories = [
  { key: "Chicken Pickles", te: "చికెన్ పచ్చళ్ళు", title: "Chicken pickles", image: "/images/categories/chicken.svg" },
  { key: "Mutton Pickles", te: "మటన్ పచ్చళ్ళు", title: "Mutton pickles", image: "/images/categories/mutton.svg" },
  { key: "Prawn Pickles", te: "రొయ్యల పచ్చళ్ళు", title: "Prawn pickles", image: "/images/categories/prawn.svg" },
  { key: "Fish Pickles", te: "చేపల పచ్చళ్ళు", title: "Fish pickles", image: "/images/categories/prawn.svg" },
  { key: "Podi Varieties", te: "పొడి రకాలు", title: "Podi varieties", image: "/images/categories/podi.svg" },
  { key: "Traditional Sweets", te: "సంప్రదాయ స్వీట్లు", title: "Traditional sweets", image: "/images/categories/sweets.svg" },
  { key: "Special Items", te: "ప్రత్యేక వంటకాలు", title: "Special items", image: "/images/categories/sweets.svg" },
  { key: "Snacks", te: "స్నాక్స్", title: "Snacks", image: "/images/products/kaju.svg" }
];
