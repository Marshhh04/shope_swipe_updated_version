import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#F6F1E7",
        "cream-2": "#EFE8DA",
        paper: "#FFFFFF",
        ink: "#14130F",
        "ink-2": "#2D2C26",
        muted: "#6B6A60",
        line: "#E1DACB",
        "line-2": "#CFC7B5",
        coral: "#ED5A2A",
        "coral-dark": "#C84715",
        moss: "#0E5E50",
        "moss-dark": "#073D34",
        butter: "#F2C84B",
        sky: "#4FB1C8",
        lilac: "#B6A4E2",
        rose: "#E89A86"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "ui-sans-serif", "system-ui"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(20, 19, 15, 0.10)",
        lift: "0 24px 80px rgba(237, 90, 42, 0.20)",
        glass: "0 16px 44px rgba(20, 19, 15, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
