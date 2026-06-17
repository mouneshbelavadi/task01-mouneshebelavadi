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
        'voyra-black': '#050508',
        'voyra-gold': '#D4A847',
        'voyra-gold-light': '#F0C96B',
        'voyra-gold-dark': '#A07830',
        'voyra-platinum': '#E8E8E8',
        'voyra-silver': '#9A9A9A',
      },
      fontFamily: {
        sans: ['var(--font-body)', 'sans-serif'],
        display: ['var(--font-display)', 'serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4A847, #F0C96B, #A07830)',
      },
    },
  },
  plugins: [],
};
export default config;
