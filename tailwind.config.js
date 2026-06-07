/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
    },
    extend: {
      colors: {
        forest: {
          950: "#0d1f17",
          900: "#1a3a2a",
          800: "#234d38",
          700: "#2d6047",
          600: "#377356",
        },
        cream: {
          50: "#fbf8f0",
          100: "#f5f0e1",
          200: "#ebe2c8",
        },
        status: {
          normal: "#10b981",
          high: "#f59e0b",
          critical: "#ef4444",
          low: "#3b82f6",
        },
      },
      fontFamily: {
        display: ['"Lora"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        glow: "0 0 20px rgba(16, 185, 129, 0.25)",
        "glow-high": "0 0 24px rgba(245, 158, 11, 0.45)",
        "glow-critical": "0 0 32px rgba(239, 68, 68, 0.55)",
        "glow-low": "0 0 24px rgba(59, 130, 246, 0.45)",
        card: "0 4px 24px -8px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255,255,255,0.04)",
      },
      animation: {
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
        blink: "blink 1.2s ease-in-out infinite",
        shimmer: "shimmer 3s linear infinite",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
