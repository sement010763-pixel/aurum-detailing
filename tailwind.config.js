/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        carbon: {
          DEFAULT: '#0B0B0D',
          card: '#101013',
          soft: '#16161A',
        },
        steel: {
          DEFAULT: '#AEB9C6',
          light: '#D7DEE6',
          dark: '#7C8794',
        },
        emerald: {
          DEFAULT: '#157A54',
          light: '#1C9668',
          deep: '#0F5E42',
        },
        silver: '#C8CDD4',
      },
      fontFamily: {
        display: ['Syne', 'Manrope', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.03em',
      },
    },
  },
  plugins: [],
};
