/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        serif: ["serif"],
      },
      colors: {
        card: "#222831",
        black2: "#272E37",
      },
      backgroundImage: {
        "gradient-custom": "linear-gradient(to right, #90D9E0, #5460E6)",
      },
    },
  },
  plugins: [],
};
