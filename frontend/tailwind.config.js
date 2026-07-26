/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#13121F",
        canvas: "#F1F2EC",
        card: "#FCFCF9",
        indigo: {
          DEFAULT: "#211B3D",
          light: "#332A5C",
        },
        saffron: {
          DEFAULT: "#E08B2E",
          light: "#F3B36B",
          dark: "#B96C1C",
        },
        signal: {
          DEFAULT: "#1C9A82",
          light: "#DFF3EE",
        },
        caution: {
          DEFAULT: "#C9832B",
          light: "#FBEEDB",
        },
        alert: {
          DEFAULT: "#C1442E",
          light: "#FBE3DE",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Manrope'", "sans-serif"],
        deva: ["'Noto Sans Devanagari'", "'Manrope'", "sans-serif"],
        tam: ["'Noto Sans Tamil'", "'Manrope'", "sans-serif"],
        tel: ["'Noto Sans Telugu'", "'Manrope'", "sans-serif"],
        ben: ["'Noto Sans Bengali'", "'Manrope'", "sans-serif"],
        kan: ["'Noto Sans Kannada'", "'Manrope'", "sans-serif"],
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(19, 18, 31, 0.35)",
      },
    },
  },
  plugins: [],
}
