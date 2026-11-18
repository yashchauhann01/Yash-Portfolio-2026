import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0a0c10",
        foreground: "#f4f4f5",
        surface: {
          DEFAULT: "#11141c",
          subtle: "#161b26",
          border: "#1f2636",
          hover: "#1e2433",
        },
        accent: {
          DEFAULT: "#10b981", // Emerald
          hover: "#34d399",
          dark: "#059669",
          muted: "rgba(16, 185, 129, 0.12)",
          glow: "rgba(16, 185, 129, 0.25)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "accent-sm": "0 0 15px -3px rgba(16, 185, 129, 0.25)",
        "accent-md": "0 0 25px -5px rgba(16, 185, 129, 0.35)",
        card: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;

