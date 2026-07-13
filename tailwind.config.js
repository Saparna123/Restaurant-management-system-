/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8f6',
          100: '#fbeee9',
          200: '#f6d9cf',
          300: '#eebead',
          400: '#e08e71',
          500: '#d56638', // vibrant amber/orange
          600: '#bd532a',
          700: '#9b4020',
          850: '#1b1b1f',
          900: '#642713',
        },
        dark: {
          50: '#f6f6f9',
          100: '#ececf3',
          200: '#d5d5e5',
          300: '#b1b1ce',
          400: '#8484ae',
          500: '#616191',
          600: '#4c4c77',
          700: '#3e3e62',
          800: '#252538',
          900: '#0f0f18',
          950: '#08080f'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
