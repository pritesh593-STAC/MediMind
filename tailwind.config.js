/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#212121',
        panel: '#2F2F2F',
        ink: '#ECECEC',
        muted: '#9B9B9B',
        line: '#424242',
      },
      maxWidth: {
        content: '850px',
      },
    },
  },
  plugins: [],
};
