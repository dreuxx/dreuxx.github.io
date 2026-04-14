/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: "#0a0a0a",
        secondary: "#a0a0a0",
        tertiary: "#151515",
        accent: "#ff6b35",
        "accent-blue": "#5b8def",
        "black-100": "#0f0f0f",
        "black-200": "#050505",
        "white-100": "#f5f5f5",
      },
      boxShadow: {
        card: "0px 35px 120px -15px #000",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
};
