import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./index.html",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        "on-background": "#dee3e6",
        surface: "#0f1416",
        "surface-card": "#121212",
        "surface-panel": "#0F1115",
        "on-surface": "#f6f1f1",
        "on-surface-variant": "#a3b1b8",
        primary: {
          DEFAULT: "#19A7CE",
          dark: "#146C94",
          glow: "#5ed4fd",
        },
        secondary: "#88cffb",
        tertiary: "#ffb871",
        "btn-blue": {
          DEFAULT: "#4f6bf7",
          hover: "#435ce6",
        },
        glass: {
          border: "rgba(255, 255, 255, 0.08)",
          bg: "rgba(25, 25, 25, 0.4)",
          hover: "rgba(35, 35, 35, 0.5)",
        },
      },
      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "2rem",
        full: "9999px",
      },
      spacing: {
        "container-max": "1280px",
        gutter: "24px",
        "section-gap": "120px",
      },
      fontFamily: {
        sans: ["Geist", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 3s infinite",
        marquee: "marquee 35s linear infinite",
        "marquee-reverse": "marquee-reverse 35s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-15px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
