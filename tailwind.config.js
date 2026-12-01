/** @type {import('tailwindcss').Config} */
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{html,ts}"],
  theme: {
    // Spacing locked to the design tokens (Spacing-0 to Spacing-900)
    spacing: {
      px: "1px", 0: "0px", 0.5: "2px", 1: "4px", 2: "8px", 3: "12px", 4: "16px",
      6: "24px", 8: "32px", 10: "40px", 12: "48px", 16: "64px", 20: "80px", 24: "96px",
    },
    extend: {
      colors: {
        bg: color("bg"), surface: color("surface"), surface2: color("surface2"), raised: color("raised"),
        border: color("border"), text: color("text"), muted: color("muted"), accent: color("accent"),
      },
      borderColor: { DEFAULT: "rgb(var(--border))" },
      fontFamily: { sans: ['"Geist Variable"', "ui-sans-serif", "system-ui", "sans-serif"] },
      maxWidth: { hero: "680px" },
      transitionTimingFunction: { DEFAULT: "cubic-bezier(0.22, 1, 0.36, 1)", out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      transitionDuration: { DEFAULT: "300ms" },
    },
  },
  plugins: [],
};
