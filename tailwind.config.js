/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Pretendard', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Noto Serif KR"', 'serif'],
        display: ['"Cormorant Garamond"', '"Noto Serif KR"', 'serif'],
      },
      colors: {
        ivory: {
          50: '#FBF8F4',
          100: '#F6F1E9',
          200: '#EFE6D6',
        },
        rose: {
          nude: '#E8C8BC',
          deep: '#B97A6A',
          dusty: '#C49A8C',
        },
        cocoa: {
          DEFAULT: '#3D2A22',
          soft: '#5A4036',
          light: '#8C6B5E',
        },
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      animation: {
        'fade-up': 'fadeUp 0.9s ease-out both',
        'shimmer': 'shimmer 2.4s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}
