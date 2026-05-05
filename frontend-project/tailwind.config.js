/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'shadow-blue': '#778da9',
        'dark-gray': '#415a77',
        'rich-black': '#0d1b2a',
        'light-gray': '#e0e1dd',
        'primary': '#1b263b',
      }
    },
  },
  plugins: [],
}
