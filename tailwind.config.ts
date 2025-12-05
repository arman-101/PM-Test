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
        primary: "var(--color-primary)",
        "primary-hover": "var(--color-primary-hover)",
        "primary-dark": "var(--color-primary-dark)",
        secondary: "var(--color-secondary)",
        bg: "var(--color-bg)",
        "bg-alt": "var(--color-bg-alt)",
        text: "var(--color-text)",
        muted: "var(--color-text-muted)",
        border: "var(--color-border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "red-gradient": "linear-gradient(135deg, #DC2626 0%, #991B1B 100%)",
        "dark-red-gradient": "linear-gradient(135deg, #7F1D1D 0%, #450A0A 100%)",
      },
    },
  },
  plugins: [],
};
export default config;

