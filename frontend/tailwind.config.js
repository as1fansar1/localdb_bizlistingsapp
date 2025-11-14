/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'airbnb-red': '#FF5A5F',
        'airbnb-teal': '#00A699',
        'airbnb-orange': '#FC642D',
        'airbnb-dark': '#484848',
        'airbnb-gray': '#767676',
      },
    },
  },
  plugins: [],
}

