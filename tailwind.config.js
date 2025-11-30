/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff5f0',
          100: '#ffe0d1',
          200: '#ffc0a3',
          300: '#ff956a',
          400: '#ff6b3d',
          500: '#ff4500',
          600: '#e63e00',
          700: '#cc3700',
          800: '#b33000',
          900: '#992900',
        },
      },
    },
  },
  plugins: [],
}

