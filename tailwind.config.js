/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#65FF00', // high-voltage neon lime from the video
          glow: '#78FF1E',
          dim: '#48B800'
        },
        editorial: {
          bg: '#000000',
          paper: '#E3E4E0',
          light: '#F2F2F2',
          muted: '#8E8E93',
          border: 'rgba(255,255,255,0.12)',
          darkBorder: 'rgba(0,0,0,0.12)'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Syne', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Space Mono', 'SF Mono', 'Menlo', 'monospace']
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        widest: '0.18em'
      }
    },
  },
  plugins: [],
}

