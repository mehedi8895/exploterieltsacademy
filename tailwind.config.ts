import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#102A43",
          blue: "#163F67",
          primary: "#1D5D8F",
          light: "#EAF3FA",
          orange: "#F28C28",
          orangeLight: "#FFF1DF",
          ink: "#172B4D",
          muted: "#627D98",
          background: "#F8FAFC",
          white: "#FFFFFF",
        },
      },
      fontFamily: {
        bengali: ["var(--font-hind-siliguri)", "sans-serif"],
        english: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 8px 30px rgba(16, 42, 67, 0.08)",
        card: "0 12px 40px rgba(16, 42, 67, 0.10)",
      },
      borderRadius: { "4xl": "2rem" },
      animation: { "fade-in": "fadeIn 0.6s ease-out" },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
