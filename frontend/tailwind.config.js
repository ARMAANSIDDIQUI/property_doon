/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#FAFAFA',
        primary: '#047857', // Vibrant Emerald green - sharp and guaranteed perfect contrast for white text
        secondary: '#D1FAE5', // Light mint for secondary buttons
        accent: '#F3F4F6',
        text: '#1F2937'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
