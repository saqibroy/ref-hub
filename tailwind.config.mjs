/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        paper: '#faf7f0',
        cream: '#f4efe4',
        linen: '#ede3d1',
        ink: '#181612',
        muted: '#6d675d',
        line: '#ded3c0',
        teal: {
          50: '#e9f6f3',
          100: '#cde9e3',
          500: '#0f766e',
          600: '#0b615b',
          700: '#094f4a',
          900: '#062f2d',
        },
        amber: {
          100: '#f8e7b4',
          400: '#d69e2e',
          500: '#b7791f',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        heading: ['Sora', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 18px 50px rgba(24, 22, 18, 0.08)',
      },
    },
  },
};
