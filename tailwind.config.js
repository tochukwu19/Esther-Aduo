/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/*.liquid',
    './sections/*.liquid',
    './templates/*.liquid',
    './snippets/*.liquid',
    './templates/customers/*.liquid',
    './assets/*.liquid',
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ['var(--font-heading-family)'],
        body: ['var(--font-body-family)'],
      },
    },
  },
  plugins: [],
}