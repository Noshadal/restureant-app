/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ember: {
          500: "#ff7a18",
          600: "#f26b0f"
        }
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Poppins", "sans-serif"]
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0,0,0,0.25)",
        glow: "0 12px 35px rgba(255, 122, 24, 0.35)"
      }
    }
  },
  plugins: []
};
