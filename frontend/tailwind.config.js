/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['DM Sans', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#C9982A',
          light: '#F0C95E',
          pale: '#FAF3E0',
        },
        cream: '#FDFAF4',
        maroon: {
          DEFAULT: '#7B1535',
          deep: '#3D1020',
        },
        rose: {
          wedding: '#C5566A',
        },
      },
    },
  },
  plugins: [],
};
