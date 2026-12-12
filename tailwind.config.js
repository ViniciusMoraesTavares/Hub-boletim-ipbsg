/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
        ],
        display: ['Lora', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      colors: {
        // Escala institucional refinada (verde + branco)
        brand: {
          50: '#f3f9f4',
          100: '#e4f1e7',
          200: '#c9e3d0',
          300: '#a0cdac',
          400: '#6fb081',
          500: '#4a915f',
          600: '#367347',
          700: '#2c5b3a',
          800: '#254a31',
          900: '#1d3a27',
          950: '#0f2116',
        },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16, 40, 24, 0.04), 0 10px 30px -18px rgba(16, 40, 24, 0.28)',
        card: '0 1px 3px rgba(16, 40, 24, 0.06), 0 22px 45px -28px rgba(16, 40, 24, 0.35)',
        glow: '0 24px 60px -26px rgba(54, 115, 71, 0.55)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
      animation: {
        'fade-up': 'fadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
