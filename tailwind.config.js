/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6FA8DC',
          dark: '#5B90C4',
          light: '#DCEFFD',
        },
        status: {
          progress: '#D97D3D',
          completed: '#4F6F52',
        },
        background: {
          DEFAULT: '#FAF8F2',
          alt: '#F5F9FC',
        },
        text: {
          primary: '#1F2937',
          secondary: '#64748B',
        },
        ui: {
          card: '#FFFFFF',
          border: '#E3EEF8',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['Fraunces', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        'card': '0 2px 10px rgba(0, 0, 0, 0.02)',
      }
    },
  },
  plugins: [],
}
