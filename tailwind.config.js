/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
     "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
        colors: {
      auth_bg: '#ffffff',
      buttonBg: '#2d3d4d',
      textLight: 'rgb(203, 205, 255)',
      hoverBg: 'rgb(5, 19, 41)',
      iconColor: 'rgb(27, 179, 148)'
      // iconbg: 'rgb(27, 80, 130, 0.5)'
    },
   fontFamily: {
     monoton: [ "Monoton", "sans-serif"],
    },
    },
   
  },
  plugins: [],
}

