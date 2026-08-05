/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        zomato: {
          red: '#e23744',
          darkred: '#cb202d',
          dark: '#1c1c1c',
          gray: '#4f4f4f',
          light: '#f8f8f8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
