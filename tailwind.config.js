/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#f0f4fa",
          100: "#dce6f2",
          200: "#b8c9e0",
          300: "#8fa6c9",
          400: "#5a739f",
          500: "#3d5278",
          600: "#2c3f5c",
          700: "#1e2d44",
          800: "#142338",
          900: "#0a1628",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
