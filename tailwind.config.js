/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./pages/**/*.{ts,tsx}", "./utils/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        accent: "#22d3ee"
      },
      fontFamily: {
        display: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        planner: "0 20px 45px -20px rgba(37, 99, 235, 0.45)"
      }
    }
  },
  plugins: []
};
