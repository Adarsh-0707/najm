/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // ✅ Added Font Families here
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: "#072A34",
          900: "#083241",
          800: "#0B3E50",
        },
        gold: "#C7A45A",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2, 8, 23, 0.12)",
      },
    },
  },
  plugins: [],
};