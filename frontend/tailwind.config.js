/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        skin: {
          50: '#FAF8F5',
          100: '#F5EFEB',
          200: '#EADCCE',
          300: '#D6C0AB',
          400: '#C2A388',
          500: '#A98467',
          600: '#8C684E',
          700: '#6F503A',
          800: '#523A2A',
          900: '#38261B',
        },
        sage: {
          50: '#F4F7F5',
          100: '#E5ECE7',
          200: '#CBD9CE',
          300: '#A7BFA9',
          400: '#7E9F82',
          500: '#5F8264',
          600: '#4A674E',
          700: '#3C523F',
          800: '#314234',
          900: '#28362B',
        },
        rosewood: {
          50: '#FDF7F7',
          100: '#FBEFED',
          200: '#F5DCDB',
          300: '#EABFBD',
          400: '#DB9A97',
          500: '#C67571',
          600: '#AC5753',
          700: '#8C4340',
          800: '#723835',
          900: '#5D312F',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Fraunces"', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        'card': '0 8px 30px rgba(0,0,0,0.06)',
        'glow': '0 0 25px rgba(169, 132, 103, 0.25)',
      }
    },
  },
  plugins: [],
}
