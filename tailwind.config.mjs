import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef8ff',
          100: '#d9efff',
          200: '#bce2ff',
          300: '#8fd0ff',
          400: '#5ab8ff',
          500: '#289bff',
          600: '#147be6',
          700: '#1062ba',
          800: '#124f95',
          900: '#153f75'
        },
        ink: {
          950: '#08111f'
        },
        mist: '#f5f8fc',
        sand: '#fff6e8'
      },
      boxShadow: {
        panel: '0 20px 50px -24px rgba(8, 17, 31, 0.35)'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(circle at top, rgba(40, 155, 255, 0.22), transparent 35%), radial-gradient(circle at 85% 20%, rgba(255, 210, 119, 0.18), transparent 24%)'
      }
    }
  },
  plugins: [typography]
};
