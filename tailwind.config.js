/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'slate-dark': "#2F4F4F",  // dark slate gray
        'pale-red': "#FFA0A0"     // pale red
      },
      fontFamily: {
        libre: ["'Libre Baskerville'", "serif"]
      }
    },
  },
  plugins: [],
}
