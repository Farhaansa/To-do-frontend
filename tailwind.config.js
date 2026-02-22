/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#1C1917',
        inkFaint: '#78716C',
        paper: '#FEFCE8',
        paperAlt: '#FEF9EF',
        paperLine: '#CBD5E1',
        margin: '#FB923C',
        cover: '#92400E',
        coverDark: '#78350F',
        ring: '#1C1917',
        accent: '#7C3AED',
        accentLight: '#A78BFA',
        highlight: '#FDE68A',
        danger: '#EF4444',
        success: '#10B981',
        desk: '#1a0f06',
        deskMid: '#2c1810',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        hand: ['"Caveat"', 'cursive'],
      },
      keyframes: {
        pageOpen: {
          '0%': { transform: 'perspective(1200px) rotateX(-28deg) scale(0.94)', opacity: '0' },
          '60%': { transform: 'perspective(1200px) rotateX(3deg) scale(1.01)', opacity: '1' },
          '100%': { transform: 'perspective(1200px) rotateX(0deg) scale(1)', opacity: '1' },
        },
        writeIn: {
          from: { opacity: '0', transform: 'translateY(5px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          from: { opacity: '0', transform: 'translateY(-10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%,100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        inkFade: {
          from: { opacity: '0', transform: 'scale(1.04)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        highlightPop: {
          '0%': { backgroundColor: '#FBBF24' },
          '100%': { backgroundColor: '#FDE68A' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'page-open': 'pageOpen 0.55s cubic-bezier(0.34,1.56,0.64,1) forwards',
        'write-in': 'writeIn 0.35s ease forwards',
        'slide-down': 'slideDown 0.3s cubic-bezier(0.16,1,0.3,1) forwards',
        'cursor-blink': 'blink 1s step-start infinite',
        'ink-fade': 'inkFade 0.25s ease forwards',
        'highlight-pop': 'highlightPop 0.4s ease forwards',
        'fade-up': 'fadeUp 0.4s ease forwards',
        'shimmer': 'shimmer 2s linear infinite',
      },
      boxShadow: {
        notebook: '0 20px 60px -10px rgba(0,0,0,0.5), 0 4px 20px rgba(0,0,0,0.3)',
        page: '4px 0 20px -4px rgba(0,0,0,0.15), -4px 0 10px -4px rgba(0,0,0,0.08)',
        glass: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)',
      },
    },
  },
  plugins: [],
};