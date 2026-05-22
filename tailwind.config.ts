import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      colors: {
        ink: "#0c0c10",
        surface: "#13131a",
        card: "#1a1a24",
        border: "rgba(255,255,255,0.07)",
        lime: {
          400: "#a3e635",
          300: "#bef264",
        },
        sky: {
          400: "#38bdf8",
        },
        rose: {
          400: "#fb7185",
        },
      },
      animation: {
        "fade-up": "fadeUp 0.7s ease both",
        "fade-up-delay-1": "fadeUp 0.7s 0.1s ease both",
        "fade-up-delay-2": "fadeUp 0.7s 0.2s ease both",
        "fade-up-delay-3": "fadeUp 0.7s 0.3s ease both",
        "fade-up-delay-4": "fadeUp 0.7s 0.45s ease both",
        pulse2: "pulse2 2.5s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse2: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.65)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
