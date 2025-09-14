/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta principal
        'ceu-paz': '#8EC5FF',
        'ceu-paz-dark': '#3C81D8',
        'oliva-vida': '#78B88F',
        'oliva-vida-dark': '#5AA771',
        'mel-providencia': '#F5C46B',
        'coral-acolhimento': '#F4A7A2',
        'lavanda-esperanca': '#C9B6FF',
        'areia-aconchego': '#F7E8D0',
        'marfim': '#FFFDF7',
        'carvao-suave': '#2A2E36',
      }
    },
  },
  plugins: [],
};
