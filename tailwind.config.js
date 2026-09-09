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
