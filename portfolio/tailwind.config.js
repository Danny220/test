/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'game-bg': '#0f172a',
        'game-primary': '#22d3ee', // Cyan
        'game-secondary': '#f472b6', // Pink
        'game-accent': '#facc15', // Yellow
        'game-dark': '#020617',
        'game-panel': 'rgba(30, 41, 59, 0.8)',
      },
      fontFamily: {
        'mono': ['"Courier New"', 'Courier', 'monospace'], // For that terminal feel
        'sans': ['"Orbitron"', 'ui-sans-serif', 'system-ui'], // If I could load a font, but standard sans is fine for now
      }
    },
  },
  plugins: [],
}
