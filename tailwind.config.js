/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyan:  "#00FFFF",
        emerald:"#50C878",
        lime: "#BFFF00", 
        amber: "#FFBF00",
        rose: "#FF007F",
        violet:"#8F00FF",
        sky: "#87CEEB",
        fuchsia:"#FF00FF",
        slate:"#708090",
        stone:"#787276",
        zinc:"#7E7E7E",
        neutral:"#A0A0A0",
    },
  },
  },
  safelist: [
    {
      pattern: /(from|via|to)-(red|blue|green|yellow|purple|pink|indigo|teal)-(|100|200|300|400|500|600|700|800|900|)/,
    },
  ],
  plugins: [],
  }
