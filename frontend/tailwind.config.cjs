/**
 * Tailwind CSS Configuration
 */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#4ADE80",
        background: "#0D1117",
        card: "#161E27",
        border: "#30363D",
        textPrimary: "#F1F5F9",
        textSecondary: "#94A3B8",
      },
    },
  },
  plugins: [],
};