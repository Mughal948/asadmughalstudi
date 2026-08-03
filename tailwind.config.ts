import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        gold: {
          50: "#FBF3DE",
          100: "#F6E7BC",
          200: "#EDD07C",
          300: "#E4B93D",
          400: "#D4AF37",
          500: "#C29A2A",
          600: "#9C7B21",
          700: "#755C19",
          800: "#4F3E11",
          900: "#282008",
        },
        ink: {
          950: "#050505",
          900: "#0B0B0C",
          800: "#141416",
          700: "#1D1D20",
          600: "#28282C",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #F6E7BC 0%, #D4AF37 45%, #9C7B21 100%)",
        "radial-glow": "radial-gradient(circle at top, rgba(212,175,55,0.15), transparent 60%)",
      },
      boxShadow: {
        gold: "0 0 40px -8px rgba(212,175,55,0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
