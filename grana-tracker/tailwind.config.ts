import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#eb6028",
          foreground: "#ffffff",
          hover: "#d4562e",
        },
        "bg-dark": "#211511",
        "surface-card": "#2f221d",
        "surface-input": "#2a2624",
        "surface-dark": "#403d39",
        "border-subtle": "#54423b",
        "text-floral": "#fffcf2",
        "text-secondary": "#b9a59d",
        success: "#22c55e",
        error: "#ef4444",
        warning: "#eab308",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        primary: "0 10px 15px -3px rgba(235, 96, 40, 0.2)",
        "primary-lg": "0 20px 25px -5px rgba(235, 96, 40, 0.3)",
      },
    },
  },
  plugins: [],
} satisfies Config;
