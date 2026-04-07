/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // StockBox brand palette (dark green + lime/yellow-green accent)
        sb: {
          dark:    '#0a1a0f',   // deepest background
          forest:  '#0d2215',   // section bg
          card:    '#102b1a',   // card background
          border:  '#1a4028',   // subtle border
          green:   '#2d6a4f',   // mid green
          lime:    '#b5e550',   // primary accent (lime-yellow)
          bright:  '#d4f04a',   // hover accent
          yellow:  '#f0e000',   // secondary accent (from website highlight)
          text:    '#e8f5e0',   // primary text
          muted:   '#7dab8a',   // muted text
        },
      },
      fontFamily: {
        display: ['"Syne"', 'sans-serif'],
        body:    ['"DM Sans"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'fade-up':      'fadeUp 0.7s ease forwards',
        'fade-in':      'fadeIn 0.6s ease forwards',
        'ticker':       'ticker 30s linear infinite',
        'pulse-slow':   'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'glow':         'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        ticker: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 10px #b5e55055' },
          '100%': { boxShadow: '0 0 30px #b5e550aa, 0 0 60px #b5e55033' },
        },
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(ellipse 80% 60% at 50% 0%, #1a4028 0%, #0a1a0f 70%)',
        'card-gradient': 'linear-gradient(135deg, #102b1a 0%, #0d2215 100%)',
        'lime-gradient': 'linear-gradient(135deg, #b5e550 0%, #d4f04a 100%)',
      },
    },
  },
  plugins: [],
}
