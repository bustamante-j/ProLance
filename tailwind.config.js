/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f0fa',
          100: '#ebe1f5',
          200: '#d7c3eb',
          300: '#c392ce',
          400: '#bb92d5',
          500: '#b382d9',
          600: '#a872d3',
          700: '#9d62cd',
          800: '#9252c7',
          900: '#8742c1',
        },
        accent: {
          50: '#f9fdf6',
          100: '#f3fbee',
          200: '#e7f7dc',
          300: '#b0cd9c',
          400: '#9bc484',
          500: '#86bb6c',
          600: '#71b254',
          700: '#5ca93c',
          800: '#47a024',
          900: '#32970c',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  darkMode: 'class',
  plugins: [],
}
