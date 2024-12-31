/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        'athena': {
          900: '#1D2020',
          800: '#2F3333',
          700: '#4D5252',
          600: '#6B7171',
          500: '#8A8F8F',
          400: '#A8AEAE',
          300: '#C6CECE',
          200: '#E4EDED',
          100: '#F2F7F7',
        },
      },
    },
  },
  plugins: [],
};
