/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Brand blues pulled from the Figma file
        brand: {
          DEFAULT: '#2f6fed',
          light: '#4f8bff',
          dark: '#13346c',
          deep: '#0e2a5c',
        },
        ink: '#16284f', // dark headings
        body: '#6b7787', // paragraph copy
        badge: '#e8f1fd', // pale blue chips
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 20px 45px -20px rgba(19, 52, 108, 0.25)',
        float: '0 12px 30px -12px rgba(15, 42, 92, 0.35)',
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #2f6fed 0%, #1f51b5 45%, #13346c 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
