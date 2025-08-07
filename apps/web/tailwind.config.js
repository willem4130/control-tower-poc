/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deal-clarifying': '#3B82F6',
        'deal-negotiating': '#F59E0B',
        'deal-sourcing': '#EAB308',
        'deal-awaiting': '#8B5CF6',
        'deal-securing': '#3B82F6',
        'deal-transport': '#10B981',
        'deal-confirmed': '#059669',
      },
      gridTemplateColumns: {
        'control-tower': '80px 350px 650px 420px',
      }
    },
  },
  plugins: [],
}