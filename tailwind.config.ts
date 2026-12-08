import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette lifted from the BookBunny logo
        midnight: {
          950: "#080619",
          900: "#0d0b22",
          800: "#15123a",
          700: "#1f1b52",
        },
        navy: "#1b2a6b",
        blush: "#f7b6cb",
        petal: "#ff9ecf",
        lilac: "#b79cff",
        mint: "#7ee8c4",
        sky: "#8ec5ff",
        cream: "#fff5e8",
      },
      fontFamily: {
        display: ['"Fredoka Variable"', "ui-rounded", "system-ui", "sans-serif"],
        sans: ['"Nunito Variable"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -6px rgba(255,158,207,0.55)",
        "glow-lilac": "0 0 40px -6px rgba(183,156,255,0.55)",
        "glow-mint": "0 0 40px -6px rgba(126,232,196,0.55)",
      },
      keyframes: {
        floaty: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          to: { backgroundPosition: "200% center" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.55" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-ring": "pulseRing 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
