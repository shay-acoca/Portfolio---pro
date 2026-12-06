import type { Config } from "tailwindcss"

// Design tokens: see docs/DESIGN_SYSTEM.md.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        obsidian: "#08090B",
        graphite: "#15171A",
        titanium: "#9CA3AF",
        porcelain: "#F5F5F7",
        silver: "#C5CBD3",
        steel: "#64748B",
        electric: { DEFAULT: "#4776E6", soft: "#7C9CF0" },
        // legacy tokens used by the resume, launch and admin pages
        background: "#0A0A0A",
        foreground: "#F5F5F5",
        muted: "#A1A1AA",
        border: "rgba(255, 255, 255, 0.08)",
        card: "rgba(255, 255, 255, 0.03)",
        accent: { DEFAULT: "#3B82F6", hover: "#2563EB" },
      },
      fontSize: {
        display: ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.045em" }],
        headline: ["clamp(2rem, 4.2vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.035em" }],
      },
      borderRadius: { "4xl": "2rem" },
      boxShadow: {
        glass: "inset 0 1px 0 0 rgba(255,255,255,0.08), 0 10px 40px -10px rgba(0,0,0,0.6)",
        float: "0 40px 80px -30px rgba(0,0,0,0.85), 0 0 0 1px rgba(255,255,255,0.06)",
      },
      maxWidth: { site: "84rem" },
    },
  },
  plugins: [],
}
export default config
