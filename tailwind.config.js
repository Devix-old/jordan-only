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
        'jordan-red': '#E31E24',
        'jordan-black': '#000000',
        'jordan-white': '#FFFFFF',
        'jordan-gray': '#1A1A1A',
        'jordan-light-gray': '#F8F9FA',
        'jordan-accent': '#FF6B35',
        'jordan-gold': '#FFD700',
      },
      fontFamily: {
        'heading': ['Space Grotesk', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'fly-to-cart': 'flyToCart 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'cart-slide-in': 'cartSlideIn 0.3s ease-out',
        'fade-in-up': 'fadeInUp 0.5s ease-out',
      },
      keyframes: {
        flyToCart: {
          '0%': { transform: 'scale(1) translateX(0) translateY(0)', opacity: '1' },
          '50%': { transform: 'scale(0.8) translateX(50%) translateY(-50%)', opacity: '0.8' },
          '100%': { transform: 'scale(0.3) translateX(100%) translateY(-100%)', opacity: '0' }
        },
        cartSlideIn: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        fadeInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      },
      boxShadow: {
        'jordan': '0 4px 14px 0 rgba(227, 30, 36, 0.15)',
        'jordan-lg': '0 10px 25px 0 rgba(227, 30, 36, 0.2)',
      }
    },
  },
  plugins: [],
}
