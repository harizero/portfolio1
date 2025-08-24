/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'golden-400': '#d4af37',
        'brown-600': '#8b4513',
        'brown-700': '#5d4e37',
        'brown-800': '#3d2415',
        'brown-900': '#2d1810',
        'amber-50': '#fffbeb',
        'amber-100': '#fef3c7',
        'amber-200': '#fde68a',
        'amber-600': '#d97706',
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'crimson': ['Crimson Text', 'serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'fadeIn': 'fadeIn 0.8s ease-out forwards',
        'slideIn': 'slideIn 0.6s ease-out forwards',
      }
    },
  },
  plugins: [],
};