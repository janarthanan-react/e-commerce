/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        secondary: {
          DEFAULT: '#3B82F6',
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        accent: {
          DEFAULT: '#0284C7',
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#38BDF8',
          500: '#0EA5E9',
          600: '#0284C7',
          700: '#0369A1',
          800: '#075985',
          900: '#0C4A6E',
        },
        success: '#16A34A',
        danger: '#DC2626',
        warning: '#F59E0B',
        price: '#16A34A',
        surface: '#F8FAFC',
        card: '#FFFFFF',
        line: '#E2E8F0',
        ink: {
          DEFAULT: '#0F172A',
          light: '#64748B',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
boxShadow: {
        soft: '0 4px 24px -6px rgba(15,23,42,0.08)',
        card: '0 8px 30px -8px rgba(15,23,42,0.12)',
        lift: '0 18px 40px -12px rgba(15,23,42,0.18)',
        glow: '0 0 0 4px rgba(37,99,235,0.15)',
        'glow-accent': '0 0 0 4px rgba(37,99,235,0.15)',
        'glow-warning': '0 0 0 4px rgba(245,158,11,0.18)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      keyframes: {
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.9)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'slide-left': {
          from: { opacity: '0', transform: 'translateX(40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-right': {
          from: { opacity: '0', transform: 'translateX(-40px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'bounce-soft': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        ripple: {
          to: { transform: 'scale(4)', opacity: '0' },
        },
'tilt': {
          '0%, 100%': { transform: 'rotate(-1.5deg)' },
          '50%': { transform: 'rotate(1.5deg)' },
        },
        shine: {
          '100%': { transform: 'translateX(200%) skewX(-20deg)' },
        },
'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(37,99,235,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(37,99,235,0)' },
        },
        pop: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '60%': { transform: 'scale(1.05)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'tilt-3d': {
          '0%, 100%': { transform: 'perspective(800px) rotateX(0deg) rotateY(0deg)' },
          '50%': { transform: 'perspective(800px) rotateX(4deg) rotateY(4deg)' },
        },
        'gradient-move': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
'ring-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(37,99,235,0.45)' },
          '100%': { boxShadow: '0 0 0 18px rgba(37,99,235,0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.4s ease-out both',
        'fade-up': 'fade-up 0.5s ease-out both',
        'scale-in': 'scale-in 0.3s ease-out both',
        'slide-left': 'slide-left 0.4s ease-out both',
        'slide-right': 'slide-right 0.4s ease-out both',
        'float': 'float 3s ease-in-out infinite',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
        shimmer: 'shimmer 1.5s infinite',
        marquee: 'marquee 30s linear infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        wiggle: 'wiggle 0.4s ease-in-out',
        'bounce-soft': 'bounce-soft 2s ease-in-out infinite',
'gradient-x': 'gradient-x 4s ease infinite',
        ripple: 'ripple 0.6s linear',
        tilt: 'tilt 4s ease-in-out infinite',
        shine: 'shine 0.9s ease-in-out',
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        pop: 'pop 0.4s ease-out',
        'tilt-3d': 'tilt-3d 5s ease-in-out infinite',
        'gradient-move': 'gradient-move 4s ease infinite',
        'ring-pulse': 'ring-pulse 1.5s ease-out infinite',
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
backgroundImage: {
        'radial-primary': 'radial-gradient(circle at 30% 20%, rgba(37,99,235,0.12), transparent 60%)',
        'radial-accent': 'radial-gradient(circle at 70% 30%, rgba(2,132,199,0.1), transparent 60%)',
        'radial-success': 'radial-gradient(circle at 60% 80%, rgba(22,163,74,0.14), transparent 60%)',
        'mesh-gradient':
          'linear-gradient(135deg, rgba(37,99,235,0.08) 0%, rgba(22,163,74,0.06) 40%, rgba(2,132,199,0.08) 100%)',
      },
    },
  },
  plugins: [],
};

