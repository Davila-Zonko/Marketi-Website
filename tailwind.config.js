/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0D2346',
          soft: '#17386B',
          deep: '#081830',
        },
        gold: {
          DEFAULT: '#EAB21B',
          rich: '#C98A13',
          champagne: '#F6E198',
        },
        ivory: '#FBF8E9',
        green: {
          DEFAULT: '#2E9B36',
        },
        bg: '#FBF8E9',
        ink: {
          DEFAULT: '#0D2346',
          soft: '#5B6472',
        },
      },
      fontFamily: {
        serif: ['Fraunces', 'serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        premium: '0 20px 60px rgba(13,35,70,0.10)',
        glow: '0 0 40px rgba(234,178,27,0.30)',
      },
      backgroundImage: {
        'page-gradient': 'linear-gradient(180deg, #FFFDF7 0%, #FBF8E9 45%, #FFFFFF 100%)',
        'hero-gradient': 'linear-gradient(135deg, #0D2346 0%, #17386B 35%, #0D2346 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F6E198, #EAB21B, #C98A13)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF, #FBF8E9)',
        'cta-gradient': 'linear-gradient(120deg, #0D2346, #102C59, #17386B)',
        'accent-gradient': 'linear-gradient(90deg, #C98A13, #EAB21B, #F6E198)',
      },
    },
  },
  plugins: [],
}

