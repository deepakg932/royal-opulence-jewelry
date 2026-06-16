/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#800020",
        secondary: "#D4AF37",
        accent: "#4A0E2E",
        background: "#1A1A1A",
        textLight: "#F5F5F5",
        cardBg: "#2A2A2A",
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Cormorant Garamond", "serif"],
        button: ["Montserrat", "sans-serif"],
      },
      animation: {
        shimmer: "shimmer 3s infinite",
        "gold-pulse": "goldPulse 2s ease-in-out infinite",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-1000px 0" },
          "100%": { backgroundPosition: "1000px 0" },
        },
        goldPulse: {
          "0%, 100%": { textShadow: "0 0 5px #D4AF37, 0 0 10px #D4AF37" },
          "50%": { textShadow: "0 0 20px #D4AF37, 0 0 30px #D4AF37" },
        },
      },
    },
  },
  plugins: [],
};
