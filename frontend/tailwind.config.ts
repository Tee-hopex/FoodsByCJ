import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#3D2418',
          light: '#5A3826',
        },
        cream: {
          DEFAULT: '#FAEFDD',
          dark: '#F0DFC2',
        },
        ember: {
          DEFAULT: '#E67E22',
          light: '#F0954A',
          dark: '#C4650F',
        },
        gold: {
          DEFAULT: '#E8A33D',
          dark: '#C98423',
        },
        olive: {
          DEFAULT: '#6B7A4F',
          dark: '#52603C',
        },
        chili: {
          DEFAULT: '#C0392B',
          dark: '#9C2E22',
        },
      },
      fontFamily: {
        heading: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient':
          'linear-gradient(135deg, rgba(61,36,24,0.75) 0%, rgba(61,36,24,0.35) 50%, rgba(61,36,24,0.75) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
