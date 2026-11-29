/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // values come from the active theme (index.css): receipt or signs
        cream: "rgb(var(--cream) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        stone: "rgb(var(--stone) / <alpha-value>)",
        forest: { DEFAULT: "rgb(var(--forest) / <alpha-value>)", deep: "rgb(var(--forest-deep) / <alpha-value>)", soft: "rgb(var(--forest-soft) / <alpha-value>)" },
        clay: { DEFAULT: "rgb(var(--clay) / <alpha-value>)", soft: "rgb(var(--clay-soft) / <alpha-value>)", ink: "rgb(var(--clay-ink) / <alpha-value>)" },
        gold: { DEFAULT: "rgb(var(--gold) / <alpha-value>)", soft: "rgb(var(--gold-soft) / <alpha-value>)" },
        mint: { DEFAULT: "rgb(var(--mint) / <alpha-value>)", soft: "rgb(var(--mint-soft) / <alpha-value>)" },
        lagoon: "rgb(var(--lagoon) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        mono: ['"Space Mono"', "ui-monospace", "monospace"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(27,26,51,.06), 0 10px 28px -14px rgba(27,26,51,.22)",
        pop: "6px 6px 0 0 rgb(var(--ink))",
      },
    },
  },
  plugins: [],
};
