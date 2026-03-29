const { colors } = require("./src/theme/colors");
const { fontFamily } = require("./src/theme/fonts");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors,
      fontFamily: {
        regular: [fontFamily.regular],
        medium: [fontFamily.medium],
        bold: [fontFamily.bold],
      },
      spacing: {
        container: "24px",
      },
      width: {
        container: "calc(100% - 48px)",
      },
      fontSize: {
        label: ["12px"],
      },
    },
  },
  plugins: [],
};
