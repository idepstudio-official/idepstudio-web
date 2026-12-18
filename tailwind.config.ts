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
        bg: {
          primary: "#07080D",
          secondary: "#0E1017",
          surface: "#131620",
          elevated: "#191D2B",
        },
        border: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          hover: "rgba(99, 115, 255, 0.45)",
        },
        text: {
          primary: "#F5F6FA",
          secondary: "#9CA3B4",
          muted: "#687083",
        },
        accent: {
          DEFAULT: "#4263EB",
          hover: "#5B73FF",
        },
        status: {
          available: "#36B37E",
          development: "#E7A94B",
          unavailable: "#E05B5B",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-inter)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-ibm-plex-mono)", "monospace"],
      },
      borderRadius: {
        sm: "4px",
        md: "6px",
      },
      maxWidth: {
        site: "1440px",
        container: "1320px",
      },
    },
  },
  plugins: [],
};

export default config;
