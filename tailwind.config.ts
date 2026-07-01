import type { Config } from "tailwindcss";

// NOTE: This file is for documentation/reference only.
// This project uses Tailwind CSS v4 which is configured via @theme in globals.css.
// The actual design tokens are defined there.
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mgc-black":     "#0D0D0D",
        "mgc-gold":      "#D4AF6A",
        "mgc-gold-deep": "#9C7A3D",
        "mgc-cream":     "#F5EFE6",
        "mgc-teal":      "#2E8B7A",
        "mgc-pink":      "#F2A5BA",
        "mgc-sage":      "#8FA395",
      },
      fontFamily: {
        playfair:   ["var(--nf-playfair)", "serif"],
        montserrat: ["var(--nf-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
