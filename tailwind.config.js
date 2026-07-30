/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          950: '#12100D',
          900: '#1B1815',
          800: '#262220',
          700: '#3A3430',
        },
        stone: {
          50: '#F8F5EF',
          100: '#EFE9DD',
          200: '#E2D9C7',
        },
        brass: {
          600: '#9A7A48',
          500: '#B08D57',
          400: '#C7A46E',
          200: '#E7D6B8',
        },
        forest: {
          700: '#2B3A2E',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 24px 70px -18px rgba(18, 16, 13, 0.55)',
        card: '0 12px 40px -14px rgba(18, 16, 13, 0.25)',
      },
      backgroundImage: {
        grain: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
