/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold:  { DEFAULT: '#D4AF37', light: '#E8C84C', dark: '#B8960C' },
        beige: { DEFAULT: '#F8F5F0', dark: '#EDE8E1' },
        spa:   { black: '#111827', gray: '#F3F4F6' },
      },
      fontFamily: {
        serif:  ['Playfair Display', 'Georgia', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF37 0%, #F0D060 50%, #D4AF37 100%)',
        'hero-gradient': 'linear-gradient(135deg, rgba(17,24,39,0.85) 0%, rgba(17,24,39,0.5) 100%)',
      },
      animation: {
        'shimmer': 'shimmer 2s infinite',
        'float':   'float 3s ease-in-out infinite',
      },
      keyframes: {
        shimmer: { '0%,100%': { opacity: 1 }, '50%': { opacity: 0.6 } },
        float:   { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      boxShadow: {
        'gold':    '0 4px 24px rgba(212,175,55,0.3)',
        'luxury':  '0 8px 40px rgba(0,0,0,0.12)',
        'card':    '0 2px 20px rgba(0,0,0,0.08)',
      },
    },
  },
  plugins: [],
};
