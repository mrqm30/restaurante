/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Poppins"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50:  "#ecfdf5",
          100: "#d1fae5",
          600: "#16a34a",
          700: "#15803d",
          900: "#064e3b",
        },
      },
    },
  },
  plugins: [],
}

