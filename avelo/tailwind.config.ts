import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#32D851",
          dark: "#0F0F0D",
          "green-dark": "#005529",
          "green-mid": "#1F784D",
          "green-light": "#BBF3C6",
          "green-muted": "#f0fdf4",
        },
        gray: {
          muted: "#B7B7B7",
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
      },
      fontSize: {
        "hero": ["6.25rem", { lineHeight: "1.1", fontWeight: "700" }],
        "section": ["3.75rem", { lineHeight: "1.15", fontWeight: "700" }],
        "body-lg": ["1.5625rem", { lineHeight: "1.6" }],
        "nav": ["1.25rem", { lineHeight: "1.5" }],
      },
      maxWidth: {
        content: "1680px",
      },
      borderRadius: {
        pill: "30px",
      },
    },
  },
  plugins: [],
};

export default config;
