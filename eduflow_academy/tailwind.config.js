/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary': '#1E3A8A', //blue-800
        'primary-50': '#EFF6FF', //blue-50
        'primary-100': '#DBEAFE', //blue-100
        'primary-200': '#BFDBFE', //blue-200
        'primary-300': '#93C5FD', //blue-300
        'primary-400': '#60A5FA', //blue-400
        'primary-500': '#3B82F6', //blue-500
        'primary-600': '#2563EB', //blue-600
        'primary-700': '#1D4ED8', //blue-700
        'primary-800': '#1E3A8A', //blue-800
        'primary-900': '#1E40AF', //blue-900
        'primary-foreground': '#FFFFFF', //white

        // Secondary Colors
        'secondary': '#0F172A', //slate-900
        'secondary-50': '#F8FAFC', //slate-50
        'secondary-100': '#F1F5F9', //slate-100
        'secondary-200': '#E2E8F0', //slate-200
        'secondary-300': '#CBD5E1', //slate-300
        'secondary-400': '#94A3B8', //slate-400
        'secondary-500': '#64748B', //slate-500
        'secondary-600': '#475569', //slate-600
        'secondary-700': '#334155', //slate-700
        'secondary-800': '#1E293B', //slate-800
        'secondary-900': '#0F172A', //slate-900
        'secondary-foreground': '#FFFFFF', //white

        // Accent Colors
        'accent': '#F97316', //orange-500
        'accent-50': '#FFF7ED', //orange-50
        'accent-100': '#FFEDD5', //orange-100
        'accent-200': '#FED7AA', //orange-200
        'accent-300': '#FDBA74', //orange-300
        'accent-400': '#FB923C', //orange-400
        'accent-500': '#F97316', //orange-500
        'accent-600': '#EA580C', //orange-600
        'accent-700': '#C2410C', //orange-700
        'accent-800': '#9A3412', //orange-800
        'accent-900': '#7C2D12', //orange-900
        'accent-foreground': '#FFFFFF', //white

        // Background Colors
        'background': '#FAFAF9', //stone-50
        'background-secondary': '#F5F5F4', //stone-100
        'surface': '#F1F5F9', //slate-100
        'surface-secondary': '#E2E8F0', //slate-200

        // Text Colors
        'text-primary': '#0F172A', //slate-900
        'text-secondary': '#64748B', //slate-500
        'text-muted': '#94A3B8', //slate-400
        'text-inverse': '#FFFFFF', //white

        // Status Colors
        'success': '#059669', //emerald-600
        'success-50': '#ECFDF5', //emerald-50
        'success-100': '#D1FAE5', //emerald-100
        'success-200': '#A7F3D0', //emerald-200
        'success-300': '#6EE7B7', //emerald-300
        'success-400': '#34D399', //emerald-400
        'success-500': '#10B981', //emerald-500
        'success-600': '#059669', //emerald-600
        'success-700': '#047857', //emerald-700
        'success-800': '#065F46', //emerald-800
        'success-900': '#064E3B', //emerald-900
        'success-foreground': '#FFFFFF', //white

        'warning': '#D97706', //amber-600
        'warning-50': '#FFFBEB', //amber-50
        'warning-100': '#FEF3C7', //amber-100
        'warning-200': '#FDE68A', //amber-200
        'warning-300': '#FCD34D', //amber-300
        'warning-400': '#FBBF24', //amber-400
        'warning-500': '#F59E0B', //amber-500
        'warning-600': '#D97706', //amber-600
        'warning-700': '#B45309', //amber-700
        'warning-800': '#92400E', //amber-800
        'warning-900': '#78350F', //amber-900
        'warning-foreground': '#FFFFFF', //white

        'error': '#DC2626', //red-600
        'error-50': '#FEF2F2', //red-50
        'error-100': '#FEE2E2', //red-100
        'error-200': '#FECACA', //red-200
        'error-300': '#FCA5A5', //red-300
        'error-400': '#F87171', //red-400
        'error-500': '#EF4444', //red-500
        'error-600': '#DC2626', //red-600
        'error-700': '#B91C1C', //red-700
        'error-800': '#991B1B', //red-800
        'error-900': '#7F1D1D', //red-900
        'error-foreground': '#FFFFFF', //white

        // Brand Specific Colors
        'deep-ocean': '#0B2447', //custom deep blue
        'sea-green': '#2E8B57', //custom sea green
        'energizing-coral': '#FF6B6B', //custom coral
        'confident-blue': '#4A90E2', //custom blue
        'action-red': '#E74C3C', //custom red
        'warm-gray': '#7F8C8D', //custom gray

        // Border Colors
        'border': '#E2E8F0', //slate-200
        'border-secondary': '#CBD5E1', //slate-300
      },
      fontFamily: {
        'headline': ['Inter', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
        'accent': ['Crimson Text', 'serif'],
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Crimson Text', 'serif'],
      },
      fontSize: {
        'responsive-xs': ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        'responsive-sm': ['1rem', { lineHeight: '1.5rem' }], // 16px
        'responsive-md': ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        'responsive-lg': ['1.25rem', { lineHeight: '1.75rem' }], // 20px
        'responsive-xl': ['1.5rem', { lineHeight: '2rem' }], // 24px
        'responsive-2xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        'responsive-3xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
        'responsive-4xl': ['3rem', { lineHeight: '1' }], // 48px
        'responsive-5xl': ['3.75rem', { lineHeight: '1' }], // 60px
      },
      spacing: {
        '18': '4.5rem', // 72px
        '88': '22rem', // 352px
        '128': '32rem', // 512px
        '144': '36rem', // 576px
      },
      boxShadow: {
        'flow': '0 4px 20px rgba(11, 36, 71, 0.1)',
        'flow-lg': '0 8px 30px rgba(11, 36, 71, 0.15)',
        'flow-xl': '0 12px 40px rgba(11, 36, 71, 0.2)',
        'glow': '0 0 20px rgba(30, 58, 138, 0.3)',
        'glow-accent': '0 0 20px rgba(249, 115, 22, 0.3)',
      },
      animation: {
        'flow-gradient': 'flow-gradient 4s ease infinite',
        'pulse-gentle': 'pulse-gentle 2s ease-in-out infinite',
        'reveal-up': 'reveal-up 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
      },
      keyframes: {
        'flow-gradient': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'pulse-gentle': {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.02)' },
        },
        'reveal-up': {
          'from': {
            opacity: '0',
            transform: 'translateY(40px)',
          },
          'to': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
        'fadeIn': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        'slideUp': {
          'from': { transform: 'translateY(10px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        'slideDown': {
          'from': { transform: 'translateY(-10px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        'scaleIn': {
          'from': { transform: 'scale(0.95)', opacity: '0' },
          'to': { transform: 'scale(1)', opacity: '1' },
        },
      },
      transitionTimingFunction: {
        'flow': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        'bounce-gentle': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      backdropBlur: {
        'xs': '2px',
      },
      borderRadius: {
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      zIndex: {
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
      },
      screens: {
        'xs': '475px',
        '3xl': '1600px',
      },
      maxWidth: {
        '8xl': '88rem',
        '9xl': '96rem',
      },
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
        '14': 'repeat(14, minmax(0, 1fr))',
        '15': 'repeat(15, minmax(0, 1fr))',
        '16': 'repeat(16, minmax(0, 1fr))',
      },
      aspectRatio: {
        '4/3': '4 / 3',
        '3/2': '3 / 2',
        '2/3': '2 / 3',
        '9/16': '9 / 16',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('@tailwindcss/aspect-ratio'),
    require('tailwindcss-animate'),
  ],
}