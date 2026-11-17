/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gearo: {
          orange: '#E85D24',
          'orange-hover': '#D44F18',
          'orange-light': '#FFF4EE',
          dark: '#1A1A1A',
          'dark-card': '#242424',
          'dark-border': '#333333',
          gray: '#F8F9FA',
          'gray-border': '#E5E7EB',
          blue: '#1E6AC7',
          green: '#10B981',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'sans-serif',
        ],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
