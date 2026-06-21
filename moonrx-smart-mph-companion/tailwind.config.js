/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        moon: {
          50: "#fff8fa",
          100: "#f8e5e8",
          200: "#f2cec5",
          300: "#edc5be",
          400: "#e8bcb7",
          500: "#e4b2b2",
          600: "#dea6b0",
          700: "#d89aae"
        },
        night: {
          950: "#090b14",
          900: "#0f1220",
          800: "#171b2e",
          700: "#222842"
        }
      },
      boxShadow: {
        glow: "0 24px 80px rgba(216, 154, 174, 0.2)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"]
      }
    }
  },
  plugins: [
    function ({ addVariant }) {
      addVariant("theme-light", ".theme-light &");
    }
  ]
};
