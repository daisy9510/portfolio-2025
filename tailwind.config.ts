import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        foreground: "hsl(222.2 47.4% 11.2%)",
        muted: "hsl(215 16.3% 46.9%)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Apple Color Emoji", "Segoe UI Emoji"],
        kotta: ["var(--font-kotta)", "serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
