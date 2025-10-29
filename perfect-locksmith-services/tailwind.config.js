/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        'primary': '#0D47A1', // Deep Blue
        'secondary': '#1565C0', // Medium Blue
        'accent': '#FFC107', // Amber/Yellow
        'light': '#F5F5F5', // Light Gray
        'dark': '#212121', // Almost Black
      }
    },
  },
  plugins: [],
}
