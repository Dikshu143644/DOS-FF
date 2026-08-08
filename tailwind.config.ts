import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        backgroundPrimary: "var(--background-primary)",
        backgroundSecondary: "var(--background-secondary)",
        surfaceWhite: "var(--surface-white)",
        surfaceWarm: "var(--surface-warm)",
        surfaceGreen: "var(--surface-green)",
        accent: "var(--accent-primary)",
        accentBright: "var(--accent-bright)",
        accentSoft: "var(--accent-soft)",
        textPrimary: "var(--text-primary)",
        textSecondary: "var(--text-secondary)",
        textMuted: "var(--text-muted)",
        live: "var(--live)",
        info: "var(--info)",
        success: "var(--success)",
        warning: "var(--warning)",
        danger: "var(--danger)"
      },
      boxShadow: {
        card: "var(--shadow-card)",
        floating: "var(--shadow-floating)"
      },
      borderRadius: {
        field: "12px",
        card: "16px",
        hero: "24px"
      },
      maxWidth: {
        page: "1440px"
      },
      fontFamily: {
        body: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "Segoe UI",
          "Arial",
          "sans-serif"
        ],
        display: ["Orbitron", "Rajdhani", "Space Grotesk", "sans-serif"],
        heading: ["Rajdhani", "Space Grotesk", "Inter", "sans-serif"],
        numeric: ["Orbitron", "Rajdhani", "monospace"]
      },
      keyframes: {
        floatSoft: {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -10px, 0)" }
        }
      },
      animation: {
        floatSoft: "floatSoft 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
