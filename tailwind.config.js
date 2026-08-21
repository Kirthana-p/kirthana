/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0B0B14',
          soft: '#12121F',
        },
        paper: {
          DEFAULT: '#FAFAFC',
          soft: '#F1F1F8',
        },
        brand: {
          blue: '#4F6EF7',
          purple: '#8B5CF6',
          mint: '#12B981',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4F6EF7 0%, #8B5CF6 100%)',
        'brand-gradient-soft': 'linear-gradient(135deg, rgba(79,110,247,0.12) 0%, rgba(139,92,246,0.12) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(31, 41, 55, 0.08)',
        'glass-dark': '0 8px 32px rgba(0, 0, 0, 0.4)',
        glow: '0 0 40px rgba(139, 92, 246, 0.25)',
      },
      animation: {
        blob: 'blob 18s infinite',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        blob: {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(30px, -40px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 25px) scale(0.95)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
