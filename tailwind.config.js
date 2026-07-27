/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#6D28D9',
        surface: '#FFFFFF',
        muted: '#7C6F91',
        accent: '#A855F7',
        success: '#22C55E',
        danger: '#EF4444',
        warning: '#F59E0B',
        background: '#FAF5FF',
        'dark-surface': '#1E1233',
        'dark-muted': '#C4B5FD',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      borderRadius: {
        xl: '1rem',
        '2xl': '1.5rem',
      },
      boxShadow: {
        soft: '0 12px 30px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
}
