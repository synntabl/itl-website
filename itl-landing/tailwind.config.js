/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        headline: ['Inter', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        label: ['Work Sans', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#ad1500',
        'primary-container': '#D32F16',
        surface: '#f9f9f9',
        'on-surface': '#1a1c1c',
        'on-background': '#1a1c1c',
        'surface-container-low': '#f3f3f4',
        'surface-container': '#eeeeee',
        'surface-container-highest': '#e2e2e2',
        secondary: '#5e5e5e',
        'dark-bg': '#1A1C1C',
      },
      borderRadius: {
        DEFAULT: '0px',
        none: '0px',
        lg: '0px',
        xl: '0px',
        full: '9999px',
      },
    },
  },
  plugins: [],
}
