/** @type {import('tailwindcss').Config} */
export default {
  content: [ "./index.html", "./src/**/*.{ts,tsx}" ],
  theme: {
    extend: {
      colors: {
        primary: "#7367f0",
        success: "#28c76f",
        warning: "#ff9f43",
        danger: "#ea5455",
        info: "#00cfe8",
        secondary: "#82868b",
        body: "#6e6b7b",
        heading: "#5e5873",
        background: "#f8f8f8",
        card: "#ffffff",
        border: "#ebe9f1",
      },
      fontFamily: {
        sans: [ "Montserrat", "sans-serif" ],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        fadeIn: 'fadeIn 0.3s ease-in-out',
      },
    },
  },
  plugins: [],
};
