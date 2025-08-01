/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        indigo: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#3F51B5',
          600: '#3F51B5',
          700: '#3730a3',
          800: '#312e81',
          900: '#1e1b4b',
        },
        orange: {
          50: '#fff7ed',
          100: '#ffedd5',
          200: '#fed7aa',
          300: '#fdba74',
          400: '#fb923c',
          500: '#FFA726',
          600: '#FFA726',
          700: '#c2410c',
          800: '#9a3412',
          900: '#7c2d12',
        },
        mint: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#A5D6A7',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        }
      },
      fontFamily: {
        'dancing-script': ['Dancing Script', 'cursive'],
      },
      fontSize: {
        'base': '18px',
      },
    },
  },
  plugins: [],
};