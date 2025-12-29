/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        title: ["Bebas Neue", "sans-serif"],
        subtitle: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
