/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F5F7FA",
        surface: "#FFFFFF",
        ink: "#1A2332",
        inkmuted: "#5B6678",
        line: "#DDE3ED",
        scan: {
          DEFAULT: "#2F6FED",
          dim: "#E7EEFD",
        },
        highlight: "#FFB020",
        good: "#16A34A",
        warn: "#D97706",
        bad: "#DC2626",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
      },
      animation: {
        scanline: "scanline 1.8s linear infinite",
      },
    },
  },
  plugins: [],
};
