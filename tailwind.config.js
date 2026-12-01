/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plum: '#6D3155',
        'plum-dark': '#52223F',
        blush: '#F6EAF0',
        mauve: '#D6A6B7',
        ivory: '#FFFDFC',
        ink: '#252025',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(109, 49, 85, 0.12)',
        card: '0 4px 20px -4px rgba(37, 32, 37, 0.06)',
      },
    },
  },
  plugins: [],
};
