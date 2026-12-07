module.exports = {
  content: ["./src/**/*.{html,jsx,js,ts,tsx}"],

  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      colors: {
        // Brand blue taken from the logo.
        brand: {
          50: "#EEF3FF",
          100: "#DCE6FF",
          200: "#B8CCFF",
          300: "#8AA9FF",
          400: "#5A84FF",
          500: "#2E62FA",
          600: "#0B4BF0",
          700: "#093CC4",
          800: "#0B3096",
          900: "#0E2A6E",
        },
        // Deep navy for text and dark sections.
        ink: {
          950: "#060D22",
          900: "#0B1533",
          800: "#152048",
          700: "#26315A",
          600: "#4A5374",
          500: "#646D8A",
          400: "#8D94AA",
          300: "#C2C7D6",
          200: "#E3E6EE",
          100: "#F1F3F8",
          50: "#F7F8FC",
        },
      },
      animation: {
        blob: "blob 7s infinite",
        "dash-flow": "dash-flow 3s linear infinite",
        "pulse-soft": "pulse-soft 2.4s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
      },
      screens: {
        sm: "480px",
        md: "768px",
        lg: "976px",
        xl: "1440px",
      },
      keyframes: {
        blob: {
          "0%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -50px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
          "100%": { transform: "translate(0px, 0px) scale(1)" },
        },
        "dash-flow": {
          to: { strokeDashoffset: "-48" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.55", transform: "scale(0.92)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
