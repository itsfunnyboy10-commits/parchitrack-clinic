/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0fdfa",
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        harvest: {
          50: "#eff6ff",
          100: "#eff6ff",
          200: "#eff6ff",
          300: "#eff6ff",
          DEFAULT: "#eff6ff",
          400: "#dbeafe",
          500: "#bfdbfe",
          600: "#93c5fd",
          700: "#60a5fa",
          800: "#3b82f6",
          900: "#2563eb",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(15,23,42,0.06)",
      },
    },
  },
  plugins: [],
};
