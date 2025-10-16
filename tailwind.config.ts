import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'spidey-red': '#E23636',
        'spidey-blue': '#2B5BA8',
        'spidey-dark': '#0A0E27',
        'spidey-accent': '#00D9FF',
      },
      fontFamily: {
        'hero': ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
