/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f7",
          100: "#d6e0eb",
          200: "#aec1d6",
          300: "#7f9cba",
          400: "#4f739a",
          500: "#345880",
          600: "#254468",
          700: "#1c3554",
          800: "#152740",
          900: "#0e1b2c",
          950: "#08111c",
        },
        maroon: {
          50: "#faecec",
          100: "#f0cdcd",
          200: "#e0a19f",
          300: "#c9716e",
          400: "#ab4b47",
          500: "#8a332f",
          600: "#722824",
          700: "#591f1c",
          800: "#421715",
          900: "#2c0f0d",
        },
        gold: {
          50: "#fbf6e9",
          100: "#f4e6bd",
          200: "#e9cd85",
          300: "#dab04f",
          400: "#c9962f",
          500: "#a97b1f",
          600: "#886118",
          700: "#674912",
          800: "#47320c",
          900: "#2c1e07",
        },
        brand: {
          50:  "#fcf1ec",
          100: "#f8ded2",
          200: "#f0bca6",
          300: "#e79b7d",
          400: "#de7b55",
          500: "#d97a5c",
          600: "#c4633f",
          700: "#a14f31",
          800: "#7a3c26",
          900: "#542a1a",
        },
        // BhuSetu citizen-portal design system (Section 22 of the spec).
        // Scoped to citizen-facing components only — department portal keeps navy/maroon/gold.
        bhusetu: {
          navy: {
            50: "#eef1f6", 100: "#d2dbe8", 200: "#a6b7d0", 300: "#7993b8",
            400: "#4d6fa0", 500: "#2e4f7e", 600: "#1c3a63", 700: "#132b4a",
            800: "#0f2340", 900: "#0B1F3A", 950: "#071527",
          },
          blue: {
            50: "#eef4fc", 100: "#d1e2f7", 200: "#a3c5ef", 300: "#75a8e7",
            400: "#478bdf", 500: "#1E5AA8", 600: "#194a8c", 700: "#143a6f",
            800: "#0f2b53", 900: "#0a1c37",
          },
          gold: {
            50: "#fbf3e2", 100: "#f4e2b8", 200: "#e9c977", 300: "#dbae4c",
            400: "#d1a13a", 500: "#C9972B", 600: "#a97e24", 700: "#87641d",
            800: "#654a15", 900: "#43310e",
          },
          green: {
            50: "#e8f8f2", 100: "#c3ecdc", 200: "#8ad9b9", 300: "#51c797",
            400: "#2aa87a", 500: "#168A63", 600: "#127252", 700: "#0d5a41",
            800: "#094230", 900: "#052a1e",
          },
          bg: "#F4F7FA",
        },
      },
      fontFamily: {
        heading: ['"Poppins"', "system-ui", "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px 0 rgba(14, 27, 44, 0.06), 0 1px 3px 0 rgba(14, 27, 44, 0.08)",
      },
    },
  },
  plugins: [],
}
