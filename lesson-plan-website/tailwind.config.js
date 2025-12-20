/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'rtl': { 'raw': '(direction: rtl)' },
        'ltr': { 'raw': '(direction: ltr)' }
      }
    },
  },
  plugins: [],
}