/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12313A',       // monsoon slate: text + dark surfaces
        lagoon: '#1F6F6B',    // backwater green: primary actions
        mist: '#E3EDE8',      // pale green-grey: soft surfaces
        paddy: '#F5F8F4',     // page background
        kasavu: '#C8A24A',    // saree-border gold: accents + focus
        coral: '#D64550',     // saved / heart
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['Figtree', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
