/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          ink: '#0A130F',
          paper: '#F3F4EF',
          signal: '#C6FF3D',
          emerald: '#059669',
          forest: '#044E3B',
          dark: '#0A130F',
          surface: '#FFFFFF',
          card: '#FFFFFF',
          border: 'rgba(10, 19, 15, 0.12)',
          'border-dark': 'rgba(198, 255, 61, 0.2)',
          text: '#0A130F',
          body: '#334155',
          muted: '#64748B',
          light: '#F3F4EF'
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'Fjalla One', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'flat': '0 2px 0 0 rgba(10, 19, 15, 0.9)',
        'subtle': '0 4px 16px -2px rgba(10, 19, 15, 0.06)',
        'elevated': '0 16px 36px -8px rgba(10, 19, 15, 0.12)',
      }
    },
  },
  plugins: [],
}
