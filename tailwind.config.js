/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      animation: {
        'drift-1': 'drift-1 120s linear infinite',
        'drift-2': 'drift-2 80s linear infinite', 
        'drift-3': 'drift-3 100s linear infinite',
        'twinkle-continuous': 'twinkle-continuous 4s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 8s ease-in-out infinite',
      },
      keyframes: {
        'drift-1': {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-20px) translateX(-10px) rotate(360deg)' },
        },
        'drift-2': {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-30px) translateX(15px) rotate(-360deg)' },
        },
        'drift-3': {
          '0%': { transform: 'translateY(0) translateX(0) rotate(0deg)' },
          '100%': { transform: 'translateY(-40px) translateX(-20px) rotate(360deg)' },
        },
        'twinkle-continuous': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.2)' },
        },
        'pulse-slow': {
          '0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
          '50%': { opacity: '0.6', transform: 'scale(1.1)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
