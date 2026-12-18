/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#15803D',
          dark: '#064E3B',
          light: '#DCFCE7',
          emerald: '#10B981',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          off: '#F8FAFC',
        },
        ink: {
          DEFAULT: '#0F172A',
          secondary: '#64748B',
        },
        borderc: '#E2E8F0',
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.04)',
        card: '0 10px 30px -5px rgba(6, 78, 59, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
        elevated: '0 20px 45px -10px rgba(6, 78, 59, 0.14)',
      },
    },
  },
  plugins: [],
};
