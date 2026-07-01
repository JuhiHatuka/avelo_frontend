/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#32D851',
        'brand-dark': '#0F0F0D',
        'brand-green-dark': '#005529',
        'brand-green-mid': '#1F784D',
        'brand-green-light': '#BBF3C6',
        'gray-muted': '#B7B7B7',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      maxWidth: {
        content: '1680px',
      },
    },
  },
  plugins: [],
};
