import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f7ff",
          100: "#e0efff",
          200: "#baddff",
          300: "#7ec2ff",
          400: "#4da6ff",
          500: "#5bc0ff",
          600: "#3b82f6",
          700: "#2563eb",
          800: "#1d4ed8",
          900: "#1e3a5f",
        },
        accent: {
          400: "#7ef7e7",
          500: "#7b8cff",
        },
        surface: {
          50: "#f4f8fb",
          100: "#eaf4ff",
          200: "#f8fbff",
          300: "#f0f4f8",
          400: "#d4dce8",
          500: "#94a3b8",
          600: "#64748b",
          700: "#334155",
          800: "#1a2332",
          900: "#0f172a",
          950: "#0a0f1a",
        },
        light: {
          50: "#ffffff",
          100: "#f8faff",
          200: "#f0f5ff",
          300: "#e8f0fe",
          400: "#dce6f5",
          500: "#c8d6e8",
          600: "#a8b9d0",
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        "gradient-y": "gradient-y 8s ease infinite",
        "gradient-xy": "gradient-xy 8s ease infinite",
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "scan": "scan 2s ease-in-out infinite",
        "scan-line": "scan-line 3s linear infinite",
        "spin-slow": "spin 8s linear infinite",
        "ping-slow": "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite",
        "microscope-scan": "microscope-scan 4s ease-in-out infinite",
        "cell-pulse": "cell-pulse 3s ease-in-out infinite",
        "roi-glow": "roi-glow 2s ease-in-out infinite",
        "detection-box": "detection-box 2.5s ease-in-out infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        "gradient-y": {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "top center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "bottom center",
          },
        },
        "gradient-xy": {
          "0%, 100%": {
            "background-size": "400% 400%",
            "background-position": "left top",
          },
          "25%": {
            "background-size": "400% 400%",
            "background-position": "right top",
          },
          "50%": {
            "background-size": "400% 400%",
            "background-position": "right bottom",
          },
          "75%": {
            "background-size": "400% 400%",
            "background-position": "left bottom",
          },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "scan": {
          "0%": { transform: "translateX(-100%)" },
          "50%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(-100%)" },
        },
        "scan-line": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "microscope-scan": {
          "0%, 100%": { transform: "translateY(-5%)", opacity: "0.3" },
          "50%": { transform: "translateY(5%)", opacity: "0.7" },
        },
        "cell-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "roi-glow": {
          "0%, 100%": { boxShadow: "0 0 5px rgba(77,166,255,0.3)" },
          "50%": { boxShadow: "0 0 20px rgba(77,166,255,0.6)" },
        },
        "detection-box": {
          "0%, 100%": { borderColor: "rgba(77,166,255,0.3)" },
          "50%": { borderColor: "rgba(77,166,255,0.8)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "grid-pattern":
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(77, 166, 255, 0.15)",
        "glow-lg": "0 0 80px rgba(77, 166, 255, 0.1)",
        "glow-accent": "0 0 40px rgba(126, 247, 231, 0.15)",
        inner: "inset 0 1px 0 0 rgba(255,255,255,0.05)",
        "light-glow": "0 0 40px rgba(77, 166, 255, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
