import type { Config } from "tailwindcss"

const config: Config = {
  darkMode: 'class',
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#e2cc92',
        secondary: '#13273f',
        dark: '#13273f',
        darker: '#0e1e2f'
      },
    },
  },
  plugins: [],
}
export default config

