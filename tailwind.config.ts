import type { Config } from 'tailwindcss';

/** Colours come from the logo (blue, yellow, red rays), softened so they melt into the page. See brand-dna.md. */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mist: '#F6F5FA',
        cloud: '#FCFCFE',
        ink: { DEFAULT: '#2F2E4E', soft: '#57567A' },
        iris: { 50: '#EEEEFA', 100: '#E2E2F6', 200: '#CBCBED', 400: '#9493D6', 500: '#6C6AC4', 700: '#4A488F', 900: '#25243F' },
        sun: { 50: '#FCF6E6', 100: '#F9EDCD', 200: '#F2DFAE', 400: '#E5C97E', 800: '#6B4F12' },
        ember: { 50: '#FBF0ED', 100: '#F7E1DB', 200: '#EEC6BD', 400: '#DF9D90', 800: '#8F3D31' },
      },
      fontFamily: {
        sans: ['"Alegreya Sans"', 'system-ui', 'sans-serif'],
        display: ['Alegreya', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
