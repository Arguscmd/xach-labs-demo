/** @type {import('tailwindcss').Config} */
const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/app/**/*.{ts,tsx}",
    "./src/sections/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    extend: {
      colors: {
        // Brand palette: ink = black, bone = white, signal = lime, violet
        ink: "rgb(var(--ink) / <alpha-value>)",
        bone: "rgb(var(--bone) / <alpha-value>)",
        signal: "rgb(var(--signal) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        // The page canvas (fixed: black page, white text)
        bg: "rgb(var(--bg) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        // Legacy names, mapped onto the canvas
        background: "rgb(var(--bg) / <alpha-value>)",
        foreground: "rgb(var(--fg) / <alpha-value>)",
        border: "rgb(var(--fg) / 0.14)",
        input: "rgb(var(--fg) / 0.28)",
        ring: "rgb(var(--signal) / <alpha-value>)",
        primary: { DEFAULT: "rgb(var(--fg) / <alpha-value>)", foreground: "rgb(var(--bg) / <alpha-value>)" },
        secondary: { DEFAULT: "rgb(var(--fg) / 0.05)", foreground: "rgb(var(--fg) / <alpha-value>)" },
        muted: { DEFAULT: "rgb(var(--fg) / 0.06)", foreground: "rgb(var(--fg) / 0.66)" },
        accent: { DEFAULT: "rgb(var(--signal) / <alpha-value>)", foreground: "rgb(var(--ink) / <alpha-value>)" },
        card: { DEFAULT: "rgb(var(--fg) / 0.03)", foreground: "rgb(var(--fg) / <alpha-value>)" },
        destructive: { DEFAULT: "rgb(var(--signal) / <alpha-value>)", foreground: "rgb(var(--ink) / <alpha-value>)" },
        popover: { DEFAULT: "rgb(var(--bg) / <alpha-value>)", foreground: "rgb(var(--fg) / <alpha-value>)" },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "var(--radius)",
        sm: "var(--radius)",
      },
      fontFamily: {
        sans: ["var(--f-body)"],
        display: ["var(--f-display)"],
        mono: ["var(--f-mono)"],
      },
      fontSize: {
        label: ["var(--t-label)", { lineHeight: "1.3" }],
        mega: ["var(--t-mega)", { lineHeight: "0.86" }],
        xxl: ["var(--t-xxl)", { lineHeight: "0.88" }],
        "fluid-xl": ["var(--t-xl)", { lineHeight: "0.92" }],
        "fluid-l": ["var(--t-l)", { lineHeight: "1.05" }],
        "fluid-m": ["var(--t-m)", { lineHeight: "1.3" }],
      },
      spacing: {
        gutter: "var(--gutter)",
        section: "var(--section)",
        header: "var(--header-h)",
        "18": "4.5rem",
        "22": "5.5rem",
        "26": "6.5rem",
        "30": "7.5rem",
      },
      maxWidth: {
        measure: "38rem",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
        "in-out": "cubic-bezier(0.87, 0, 0.13, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
