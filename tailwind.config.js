/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        meneto: {
          blue: {
            DEFAULT: '#0E1B2C',
            dark: '#07111D',
            light: '#1B2E46',
          },
          gold: {
            DEFAULT: '#C5A880',
            dark: '#A6875C',
            light: '#F7F2EC',
            pale: '#E9E0D2',
          }
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        cursive: ['Alex Brush', 'cursive'],
        outfit: ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

