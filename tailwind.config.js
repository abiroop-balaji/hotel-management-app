/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          light: '#0D1B2A',
          DEFAULT: '#091521'
        },
        'crimson': {
          DEFAULT: '#E63946',
          dark: '#d32535'
        },
        'gray': {
          light: '#BAC8D3'
        }
      }
    },
  },
  plugins: [],
}