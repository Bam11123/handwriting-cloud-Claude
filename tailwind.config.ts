import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#d9e2ec",
          300: "#b8c4d3",
          400: "#90a4ba",
          500: "#62748a",
          600: "#475569",
          700: "#334155",
          800: "#1f2937",
          900: "#0f172a"
        }
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at top left, rgba(110,168,255,0.18), transparent 35%), radial-gradient(circle at top right, rgba(244,114,182,0.16), transparent 30%), linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.78))"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(15, 23, 42, 0.08)",
        panel: "0 12px 40px rgba(15, 23, 42, 0.06)"
      },
      borderRadius: {
        "4xl": "2rem"
      }
    }
  },
  plugins: []
} satisfies Config;
