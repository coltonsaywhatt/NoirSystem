import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        carbon: '#0b0c0d',
        graphite: '#151719',
        ash: '#a7abb0',
        signal: '#ff6a1a',
        bone: '#f4f1ea',
        olive: '#5b6049',
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      boxShadow: {
        signal: '0 0 36px rgba(255, 106, 26, 0.26)',
        panel: '0 24px 80px rgba(0,0,0,0.55)',
      },
      backgroundImage: {
        'carbon-grid':
          'linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)',
        scanline:
          'linear-gradient(rgba(255,255,255,.05) 50%, rgba(0,0,0,.08) 50%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
