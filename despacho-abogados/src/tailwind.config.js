/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Esto define el azul oscuro de tu firma para que Tailwind lo reconozca
        primary: '#0a0f2c',
      },
    },
  },
  plugins: [],
}