/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-cyan': '#00ffff',
        'neon-pink': '#ff00ff',
        'dark-bg': '#0a0a0a',
        'dark-card': '#1a1a1a',
      },
      boxShadow: {
        'neon': '0 0 10px #00ffff, 0 0 20px #00ffff, 0 0 30px #00ffff',
        'neon-hover': '0 0 15px #00ffff, 0 0 30px #00ffff, 0 0 45px #00ffff',
      }
    },
  },
  plugins: [],
}
