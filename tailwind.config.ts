import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: "#FFD6E0",
          "pink-deep": "#F48FB1",
          peach: "#FFE2C8",
          "peach-deep": "#FFAB76",
          lavender: "#E6DCFF",
          "lavender-deep": "#B39DDB",
          cream: "#FFF9F0",
          "cream-warm": "#FFF2DC",
          mint: "#D5F5E3",
          "mint-deep": "#76D7A8",
        },
        ink: {
          primary: "#43313A",
          secondary: "#6E5662",
        },
      },
      fontFamily: {
        sans: ["var(--font-fredoka)", "system-ui", "sans-serif"],
        hand: ["var(--font-caveat)", "cursive"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        kawaii: "1.75rem",
        pill: "9999px",
      },
      boxShadow: {
        kawaii: "0 12px 30px -10px rgba(138, 92, 114, 0.22)",
        card: "0 16px 36px -14px rgba(120, 80, 100, 0.25)",
        button: "0 6px 0 0 rgba(190, 120, 145, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
