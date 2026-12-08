import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1240px" },
    },
    extend: {
      colors: {
        brand: {
          50: "#effcf9",
          100: "#c9f7ee",
          200: "#94eedd",
          300: "#57ddc8",
          400: "#27c3ae",
          500: "#0fa695",
          600: "#0a8579",
          700: "#0d6a62",
          800: "#105550",
          900: "#124743",
          950: "#032b29",
        },
        ink: {
          DEFAULT: "#0b1c2c",
          soft: "#475467",
          muted: "#667085",
        },
        coral: "#ff6b57",
        surface: "#f5f8fa",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(11, 28, 44, 0.15)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
