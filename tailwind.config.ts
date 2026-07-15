import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#ffffff",
        "card-bg": "#ffffff",
        "card-border": "#e5e5e5",
        primary: "#f97316",
        "primary-hover": "#fb923c",
        secondary: "#fbbf24",
        muted: "#737373",
      },
      fontFamily: {
        sans: ["'Clash Display'", "system-ui", "sans-serif"],
        display: ["'Clash Display'", "system-ui", "sans-serif"],
      },
      spacing: {
        section: "120px",
      },
    },
  },
  plugins: [],
};
export default config;
