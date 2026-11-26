/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAF8F3',
        sand: '#F3EFE6',
        primary: {
          50: '#F2F7F4',
          100: '#E0EDE5',
          200: '#C3DBC9',
          300: '#9AC3A7',
          400: '#6DA480',
          500: '#49855F',
          600: '#356A49',
          700: '#2A543B',
          800: '#21422F',
          900: '#163022',
          950: '#0C1D14',
        },
        harvest: {
          50: '#FCF7EC',
          100: '#F7EBD0',
          200: '#EED49D',
          300: '#E3B764',
          400: '#D69B3A',
          500: '#BE7F24',
          600: '#9B611B',
          700: '#7B4918',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(22, 48, 34, 0.06)',
        'elevated': '0 12px 36px -6px rgba(22, 48, 34, 0.12)',
        'card': '0 1px 3px rgba(22, 48, 34, 0.04), 0 8px 24px -4px rgba(22, 48, 34, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'modal-in': 'modalIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        modalIn: {
          '0%': { opacity: '0', transform: 'scale(0.96) translateY(8px)' },
          '100%': { opacity: '1', transform: 'scale(1) translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
