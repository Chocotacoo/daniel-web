/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1400px",
    },
    extend: {
      animation: {
        'jump-in': 'jump-in 1s',
      },
      keyframes: {
        'jump-in': {
          '0%': {
            transform: 'scale(0.5) translateY(100%)',
            opacity: '0',
          },
          '50%': {
            transform: 'scale(1.1) translateY(-10%)',
            opacity: '0.7',
          },
          '100%': {
            transform: 'scale(1) translateY(0)',
            opacity: '1',
          },
        },
      }
    },
    fontFamily: {
      titleNameStyle: ["Bebas Neue", "serif"],
      paraTextStyle: ["Playwrite IN", "serif"],
      headingTextStyle: ["Bebas Neue", "serif"],
    }
  },
  plugins: [],
};
