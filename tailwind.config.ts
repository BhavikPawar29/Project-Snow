import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        glow: "0 0 40px rgba(194, 158, 88, 0.18)",
        glowStrong: "0 0 70px rgba(194, 158, 88, 0.26)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        handwriting: ["var(--font-caveat)", "cursive"]
      },
      backgroundImage: {
        "cinematic-radial":
          "radial-gradient(circle at top, rgba(194,158,88,0.18), transparent 38%), radial-gradient(circle at bottom, rgba(255,255,255,0.06), transparent 24%)"
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(0, -12px, 0) scale(1.03)" }
        },
        breathe: {
          "0%, 100%": { opacity: "0.22", transform: "scale(1)" },
          "50%": { opacity: "0.34", transform: "scale(1.05)" }
        },
        floatUp: {
          "0%": { transform: "translate3d(0, 18px, 0)", opacity: "0" },
          "100%": { transform: "translate3d(0, 0, 0)", opacity: "1" }
        }
      },
      animation: {
        drift: "drift 14s ease-in-out infinite",
        breathe: "breathe 8s ease-in-out infinite",
        floatUp: "floatUp 0.8s ease-out both"
      }
    }
  },
  plugins: []
};

export default config;
