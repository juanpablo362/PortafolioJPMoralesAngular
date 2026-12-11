/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#1a1d23',
          soft: '#3d4450',
        },
        paper: {
          DEFAULT: '#f3f4f6',
          raised: '#ffffff',
        },
        line: '#d2d6de',
        muted: '#5c6470',
        accent: {
          DEFAULT: '#1f6b72',
          soft: 'rgba(31, 107, 114, 0.1)',
          muted: 'rgba(31, 107, 114, 0.35)',
        },
      },
    },
  },
  plugins: [],
}
