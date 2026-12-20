/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emeraldRoyal: {
          950: '#041410',
          900: '#07211B',
          800: '#0D352B',
          700: '#14493C',
        },
        ivorySilk: {
          50: '#FFFDF8',
          100: '#FAF3E3',
          200: '#F2E5C9',
          300: '#E5CFA3',
        },
        royalGold: {
          100: '#FFF5D6',
          200: '#F5DF9A',
          300: '#E7C568',
          400: '#D4AF37',
          500: '#B58B22',
          600: '#8A6612',
        },
        crimsonRoyal: {
          800: '#6E1824',
          900: '#490D16',
          950: '#2B060B',
        },
        sapphireNight: {
          800: '#161C42',
          900: '#0C102B',
          950: '#060818',
        },
      },
      fontFamily: {
        display: ['"Cinzel Decorative"', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        serifEditorial: ['"Cormorant Garamond"', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sansUi: ['"Plus Jakarta Sans"', 'sans-serif'],
        devanagari: ['"Tiro Devanagari Sanskrit"', 'serif'],
      },
      boxShadow: {
        goldGlow: '0 0 40px rgba(212, 175, 55, 0.25)',
        goldCard: '0 20px 60px -15px rgba(4, 20, 16, 0.65), 0 0 0 1px rgba(212, 175, 55, 0.3)',
      },
    },
  },
  plugins: [],
}
