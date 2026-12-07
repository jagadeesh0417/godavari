import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { cream: "#FFF1CC", parchment: "#F9E8BC", forest: "#123F24", deep: "#0B351F", maroon: "#8F171B", mustard: "#F4C51A", golden: "#D99B2B", brown: "#42251B" }, fontFamily: { display: ["var(--font-lobster)"], serif: ["var(--font-lora)"], sans: ["var(--font-poppins)"], telugu: ["var(--font-telugu)"] } } },
  plugins: []
};
export default config;
