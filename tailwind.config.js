/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Sans display — primary brand voice (replaces banned Instrument Serif)
        display: ["'Cabinet Grotesk'", 'sans-serif'],
        // Body grotesque — keeps existing Barlow (no extra font requests)
        body: ["'Barlow'", 'sans-serif'],
        // Mono for numbers / data — pairs with Cabinet Grotesk per taste-skill §4.1
        mono: ["'JetBrains Mono'", 'ui-monospace', 'monospace'],
        // Legacy aliases kept so any missed reference still renders in display sans
        heading: ["'Cabinet Grotesk'", 'sans-serif'],
      },
      colors: {
        // Eco Forest palette — sage moss greens replacing amber
        sage: {
          300: '#a4c79a',
          400: '#a4c79a',
          500: '#7da87d',
          600: '#5e8a64',
          700: '#3f6b4d',
        },
        leaf: {
          300: '#b8d9af',
          400: '#92c084',
          500: '#6ea55e',
        },
        forest: {
          300: '#a3bcae',
          400: '#6f9582',
          500: '#4f7d5c',
          600: '#3a6649',
          700: '#2a4f3b',
          800: '#1c3829',
          900: '#14231a',
          950: '#0d1612',
        },
        cream: {
          100: '#f4efe6',
          200: '#e8dcc4',
          300: '#d6c9a9',
        },
        // Backwards-compat aliases so amber refs still work
        amber: {
          300: '#b8d9af',
          400: '#a4c79a',
          500: '#7da87d',
          600: '#5e8a64',
        },
        ink: '#0d1612',
        paper: '#f4efe6',
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '-0.03em',
        eyebrow: '0.14em',
      },
      maxWidth: {
        prose: '65ch',
        display: '20ch',
      },
    },
  },
  plugins: [],
}