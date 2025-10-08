/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",                  // watches your root HTML file for Tailwind classes
    "./src/**/*.{js,ts,jsx,tsx}",    // watches all JS/TS/React files inside src/
  ],
  theme: {
    extend: {},                      // used to customize the default Tailwind theme
  },
  plugins: [],                       // add plugins here (like forms, typography, etc.)
};

