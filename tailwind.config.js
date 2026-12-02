/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gb: {
          primary: '#0f2647',
          blue: '#0e52ff',
          blueDark: '#0038c4',
          yellow: '#fdd300',
          yellowHover: '#e6c003',
          dark: '#121212',
          night: '#070b14',
          nightSurface: '#0f172a',
          nightCard: '#141e33',
          gray: '#f8f9fa',
          muted: '#6c757d',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'Poppins', 'system-ui', 'sans-serif'],
      },
      container: {
        center: true,
        padding: { DEFAULT: '1rem', sm: '1.5rem', lg: '2rem' },
      },
    },
  },
  plugins: [],
};
