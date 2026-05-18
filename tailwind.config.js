/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1e40af',
        secondary: '#3b82f6',
        danger: '#dc2626',
        success: '#1624a3ff',
        warning: '#0415caff'
      }
    },
  },
  plugins: [],
}
