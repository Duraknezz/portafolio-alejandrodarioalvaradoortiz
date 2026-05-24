import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", 
  ],
  theme: {
    extend: {
      colors: {
        navyblue: '#002060',
        lightnavy: '#003399', 
      },
    },
  },
  plugins: [],
};
export default config;