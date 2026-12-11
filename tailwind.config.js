/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
        display: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#111827',
          soft: '#1f2937',
        },
        paper: {
          DEFAULT: '#f5f6f8',
          raised: '#ffffff',
        },
        line: '#d1d5db',
        muted: '#4b5563',
        accent: {
          DEFAULT: '#111827',
          soft: 'rgba(17, 24, 39, 0.06)',
          muted: 'rgba(17, 24, 39, 0.25)',
        },
      },
      borderRadius: {
        sm: '2px',
        DEFAULT: '3px',
        md: '4px',
      },
    },
  },
  plugins: [],
}
