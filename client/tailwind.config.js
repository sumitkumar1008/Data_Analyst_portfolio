/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111827',
        muted: '#596273',
        line: '#E4E7EC',
        soft: '#F7F8FA',
        accent: {
          DEFAULT: '#2456D3',
          soft: '#EAF0FD',
        },
        chart: {
          light: '#B9C9F2',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
