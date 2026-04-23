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
      colors: {
        background: "#FAF7F2",
        foreground: "#1A202C",
        border: "#E7E5E4",
        input: "#E7E5E4",
        ring: "#0E7C86",
        ink: { DEFAULT: '#1A202C' },
        cream: { DEFAULT: '#FAF7F2', 100: '#FAF7F2' },
        accent: { DEFAULT: '#D7EEF0' },
        teal: { DEFAULT: '#0E7C86', 500: '#0E7C86', 300: '#7DD3DF' },
        navy: { DEFAULT: '#0B2E4F', 900: '#0B2E4F', 800: '#1A3E5F' },
        'gray-warm': { DEFAULT: '#555C66' },
        success: { DEFAULT: '#2F7D32' },
        danger: { DEFAULT: '#B02A2A' },
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        serif: ['var(--font-crimson)'],
      }
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
};
export default config;
