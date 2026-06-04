import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coal: '#0f0f12',
        graphite: '#17171d',
        ember: '#8f1d1d',
        rust: '#b43c2f',
        parchment: '#d7c8ad',
        mist: '#9da0aa',
      },
      fontFamily: {
        display: ['"Bebas Neue"', '"Arial Narrow"', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 48px rgba(180, 60, 47, 0.18)',
      },
      backgroundImage: {
        grain: 'radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 45%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
