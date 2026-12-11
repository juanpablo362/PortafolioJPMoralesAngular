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
          soft: '#374151',
        },
        paper: {
          DEFAULT: '#f5f6f8',
          raised: '#ffffff',
        },
        line: '#e5e7eb',
        muted: '#6b7280',
        accent: {
          DEFAULT: '#111827',
          soft: 'rgba(17, 24, 39, 0.06)',
          muted: 'rgba(17, 24, 39, 0.2)',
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
