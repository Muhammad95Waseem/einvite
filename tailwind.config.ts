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
        ink: {
          DEFAULT: "#1C1A17",
          soft: "#3A3530",
        },
        parchment: {
          DEFAULT: "#FBF7F0",
          deep: "#F3ECDF",
        },
        rosewood: {
          50: "#FBF0EF",
          200: "#E4B9B6",
          400: "#A34B48",
          DEFAULT: "#7A2E2E",
          600: "#5E2222",
          900: "#3A1414",
        },
        gilt: {
          100: "#F1E4C9",
          300: "#D9BE85",
          DEFAULT: "#B08D57",
          600: "#8A6A3C",
        },
        sage: {
          DEFAULT: "#6B7A5E",
          600: "#535F49",
        },
        chrome: {
          50: "#F8F7F5",
          100: "#F1EFEB",
          200: "#E5E2DC",
          300: "#D3CFC6",
          500: "#8B857C",
          700: "#57534E",
          900: "#28251F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
        ui: ["var(--font-ui)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(28,26,23,0.04), 0 12px 32px -12px rgba(28,26,23,0.18)",
        phone: "0 30px 60px -20px rgba(28,26,23,0.35), 0 0 0 1px rgba(28,26,23,0.06)",
      },
      backgroundImage: {
        "hairline-gold": "linear-gradient(90deg, transparent, #B08D57 20%, #B08D57 80%, transparent)",
      },
      keyframes: {
        "seal-pulse": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.04)" },
        },
      },
      animation: {
        "seal-pulse": "seal-pulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
