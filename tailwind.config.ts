import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        luxury: {
          black: "#0F0F0F",
          charcoal: "#171717",
          ivory: "#F7F5F0",
          stone: "#D9D4CC",
          gold: "#C5A880",
          goldHover: "#B3966E",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-jakarta)", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.2em",
        extrawide: "0.3em",
      },
    },
  },
  plugins: [],
};
export default config;
