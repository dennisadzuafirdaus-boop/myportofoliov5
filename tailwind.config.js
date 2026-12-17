/** @type {import('tailwindcss').Config} */
const pine = {
  50: "#eef4f0",
  100: "#dce8df",
  200: "#c3d6c9",
  300: "#a6dcbb",
  400: "#8fd0a8",
  500: "#1f5c45",
  600: "#174a37",
  700: "#113a2b",
  800: "#0e1f16",
  900: "#121513",
  950: "#0b100d",
};

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        black: "#121513",
        white: "#ecefec",
        blue: pine,
        violet: pine,
        cyan: pine,
        emerald: pine,
        neutral: {
          50: "#ecefec",
          100: "#ecefec",
          200: "#ecefec",
          300: "#b9c1bc",
          400: "#b9c1bc",
          500: "#929a95",
          600: "#929a95",
          700: "#6b746e",
          800: "#282e2a",
          900: "#1e2320",
          950: "#121513",
        },
      },
      fontSize: {
        sm: ["0.9375rem", { lineHeight: "1.5" }],
        base: ["1.0625rem", { lineHeight: "1.65" }],
      },
      fontWeight: {
        medium: "600",
        black: "700",
      },
    },
  },
  plugins: [],
};
