/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // All colours come from CSS variables in src/index.css so light/dark switch instantly.
        bg: 'rgb(var(--bg) / <alpha-value>)',
        alt: 'rgb(var(--alt) / <alpha-value>)',
        card: 'rgb(var(--card) / <alpha-value>)',
        brand: 'rgb(var(--brand) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
        heading: 'rgb(var(--heading) / <alpha-value>)',
        body: 'rgb(var(--body) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgb(var(--brand) / 0.25)',
        glow: '0 0 0 1px rgb(var(--brand) / 0.35), 0 20px 60px -15px rgb(var(--brand) / 0.45)',
      },
    },
  },
  plugins: [],
};
