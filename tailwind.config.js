/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Cobalt brand type: Commissioner for body/UI, Literata for headlines.
        sans: ["Commissioner", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Literata", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};
