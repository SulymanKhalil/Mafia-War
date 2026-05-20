/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#040d1a",
          900: "#060f21",
          800: "#0a1628",
          700: "#0e1f38",
          600: "#132848",
          500: "#1a3560",
        },
        mafia: "#e53e3e",
        civilian: "#3b82f6",
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
