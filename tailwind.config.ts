import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          0: "#050608",
          50: "#080A0D",
          100: "#0C0E12",
          200: "#101319",
          300: "#161A21",
          400: "#1E222B",
          500: "#262B35",
        },
        text: {
          primary: "#EDEEF0",
          secondary: "#9CA0A9",
          tertiary: "#5C606A",
          quiet: "#3C3F47",
          mute: "#262931",
        },
        accent: {
          signal: "#7DF9C7",
          warm: "#E6CFA8",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        tighter2: "-0.032em",
        wide2: "0.22em",
      },
      fontSize: {
        "display-2xl": ["clamp(56px, 8vw, 104px)", { lineHeight: "0.95", letterSpacing: "-0.045em" }],
        "display-xl": ["clamp(44px, 6vw, 76px)", { lineHeight: "0.98", letterSpacing: "-0.04em" }],
        "display-lg": ["clamp(36px, 4.8vw, 56px)", { lineHeight: "1.02", letterSpacing: "-0.032em" }],
        "display-md": ["clamp(28px, 3.4vw, 40px)", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
      },
      animation: {
        drift: "drift 28s ease-in-out infinite",
        "drift-slow": "drift 46s ease-in-out infinite",
        "drift-slower": "drift 64s ease-in-out infinite",
        caret: "caret 1.05s steps(1) infinite",
        scan: "scan 7s linear infinite",
        breathe: "breathe 6s ease-in-out infinite",
        rotate: "rotate 28s linear infinite",
        marquee: "marquee 60s linear infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(3%,-2%,0) scale(1.05)" },
        },
        caret: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        rotate: {
          to: { transform: "rotate(360deg)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
