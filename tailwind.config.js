/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,mdx}",
    "./components/**/*.{js,jsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: "#ec3535",
          redHover: "#f43f3f",
          redDark: "#c92525",
          lightBg: "#f7f7f7",
          border: "#eaeaea",
          borderDark: "#dddddd",
        },
      },
      fontFamily: {
        sans: ["var(--font-open-sans)", "Open Sans", "sans-serif"],
        work: ["var(--font-work-sans)", "Work Sans", "sans-serif"],
        serif: ["var(--font-pt-serif)", "PT Serif", "serif"],
        roboto: ["var(--font-roboto)", "Roboto", "sans-serif"],
      },
      maxWidth: {
        container: "1400px",
      },
    },
  },
  plugins: [],
};
