import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        "bg-clear": "var(--bg-clear)",
        "bg-drizzle": "var(--bg-drizzle)",
        "bg-moderate": "var(--bg-moderate)",
        "bg-heavy": "var(--bg-heavy)",
        "bg-storm": "var(--bg-storm)",
        "accent-drizzle": "var(--accent-drizzle)",
        "accent-moderate": "var(--accent-moderate)",
        "accent-heavy": "var(--accent-heavy)",
        "accent-storm": "var(--accent-storm)",
      },
    },
  },
  plugins: [],
};

export default config;
