import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        label: ["var(--font-label)", "system-ui", "sans-serif"],
        heading: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.5rem,5vw,3.75rem)", { lineHeight: "1", letterSpacing: "0" }],
        display: ["clamp(2rem,4vw,3.125rem)", { lineHeight: "1.05", letterSpacing: "0" }],
        "section-h3": ["clamp(1.375rem,3vw,1.875rem)", { lineHeight: "1.1" }],
        body: ["17px", { lineHeight: "1.55" }],
        eyebrow: ["14px", { lineHeight: "1.43", letterSpacing: "0.5px" }],
      },
      colors: {
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        kynd: {
          coral: "var(--kynd-coral)",
          plum: "var(--kynd-plum)",
          cream: "var(--kynd-cream)",
          charcoal: "var(--kynd-charcoal)",
          grey: "var(--kynd-grey)",
          mauve: "var(--kynd-mauve)",
          peach: "var(--kynd-peach)",
          sky: "var(--kynd-sky)",
          sage: "var(--kynd-sage)",
          teal: "var(--kynd-teal)",
          white: "var(--kynd-white)",
        },
      },
      backgroundImage: {
        "kynd-hero": "var(--gradient-hero)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: "calc(var(--radius) + 4px)",
        "2xl": "calc(var(--radius) + 10px)",
        "3xl": "calc(var(--radius) + 16px)",
        kynd: "3px",
        "kynd-md": "8px",
      },
      boxShadow: {
        soft: "0 1px 0 rgba(88, 38, 70, 0.04), 0 12px 40px -16px rgba(88, 38, 70, 0.08)",
        lift: "0 1px 2px rgba(88, 38, 70, 0.03), 0 4px 12px -4px rgba(88, 38, 70, 0.06)",
        "kynd-card": "0 4px 24px rgba(88, 38, 70, 0.08)",
      },
      maxWidth: {
        prose: "42rem",
        app: "80rem",
        kynd: "1280px",
      },
      spacing: {
        18: "4.5rem",
        22: "5.5rem",
        30: "7.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
