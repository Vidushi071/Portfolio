/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        spotifyBg: '#121212',
        spotifyCard: '#181818',
        spotifyHover: '#282828',
        spotifyGreen: '#1DB954',
        spotifyMuted: '#B3B3B3',
      },
    },
  },
  plugins: [],
};
