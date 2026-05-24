import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#0B0F19",
        cyanGlow: "#00D9FF",
        violetGlow: "#7C3AED",
        mutedText: "#A1A1AA"
      },
      fontFamily: {
        heading: ["var(--font-sora)", "Inter", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 38px rgba(0, 217, 255, 0.22)",
        violet: "0 0 44px rgba(124, 58, 237, 0.25)"
      },
      backgroundImage: {
        "premium-radial":
          "radial-gradient(circle at 20% 20%, rgba(0,217,255,.18), transparent 28%), radial-gradient(circle at 80% 10%, rgba(124,58,237,.22), transparent 26%), radial-gradient(circle at 50% 85%, rgba(0,217,255,.08), transparent 34%)"
      }
    }
  },
  plugins: []
};

export default config;
