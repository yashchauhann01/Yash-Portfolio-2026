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
        background: "rgb(var(--color-background) / <alpha-value>)",
        foreground: "rgb(var(--color-foreground) / <alpha-value>)",
        muted: "rgb(var(--color-muted) / <alpha-value>)",
        surface: {
          DEFAULT: "rgb(var(--color-surface) / <alpha-value>)",
          subtle: "rgb(var(--color-surface-subtle) / <alpha-value>)",
          border: "rgb(var(--color-border) / <alpha-value>)",
          "border-hover": "rgb(var(--color-border-hover) / <alpha-value>)",
          hover: "rgb(var(--color-surface-hover) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "rgb(var(--color-accent) / <alpha-value>)",
          hover: "rgb(var(--color-accent-hover) / <alpha-value>)",
          dark: "rgb(var(--color-accent-dark) / <alpha-value>)",
          muted: "rgb(var(--color-accent) / 0.12)",
          glow: "rgb(var(--color-accent) / 0.25)",
        },
        secondary: "rgb(var(--color-secondary) / <alpha-value>)",
        availability: "rgb(var(--color-availability) / <alpha-value>)",
        syntax: {
          keyword: "rgb(var(--color-syntax-keyword) / <alpha-value>)",
          type: "rgb(var(--color-syntax-type) / <alpha-value>)",
          string: "rgb(var(--color-syntax-string) / <alpha-value>)",
          number: "rgb(var(--color-syntax-number) / <alpha-value>)",
        },
        danger: "rgb(var(--color-danger) / <alpha-value>)",
        warning: "rgb(var(--color-warning) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "accent-sm": "0 0 15px -3px rgb(var(--color-accent) / 0.25)",
        "accent-md": "0 0 25px -5px rgb(var(--color-accent) / 0.35)",
        "accent-lg": "0 0 30px -5px rgb(var(--color-accent) / 0.45)",
        card: "0 10px 30px -10px rgb(0 0 0 / 0.5)",
      },
    },
  },
  plugins: [],
};

export default config;
