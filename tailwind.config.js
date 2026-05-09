/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B0F19",
        secondary: "#111827",
        accent: "#EF4444",
        "neon-red": "#FF3131",
      },
      fontFamily: {
        orbitron: ["Orbitron", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'neon': '0 0 5px #EF4444, 0 0 20px #EF4444',
        'neon-strong': '0 0 10px #EF4444, 0 0 40px #EF4444',
      }
    },
  },
  plugins: [],
}
