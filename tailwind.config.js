/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // enables dark mode toggle via a CSS class
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx,mdx}", // scans your React components + MDX docs
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      colors: {
        brand: {
          DEFAULT: "#2563eb", // brand-blue
          dark: "#1e40af",    // darker brand blue
          light: "#60a5fa",   // lighter brand blue
        },
      },
      boxShadow: {
        "soft": "0 4px 12px rgba(0, 0, 0, 0.05)",
        "card": "0 2px 10px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [
    require("@tailwindcss/forms"),   // better form styling
    require("@tailwindcss/typography"), // for MDX/blog content
    require("@tailwindcss/aspect-ratio"), // responsive embeds
  ],
};
