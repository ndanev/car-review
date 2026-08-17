import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  darkMode: 'class',
  content: [
    './components/**/*.{vue,js,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './app.vue',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
          soft: 'rgb(var(--c-ink-soft) / <alpha-value>)',
          surface: 'rgb(var(--c-ink-surface) / <alpha-value>)',
          border: 'rgb(var(--c-ink-border) / <alpha-value>)',
        },
        bronze: {
          DEFAULT: '#C08552', // primary accent — warm automotive copper/paint
          light: '#DDA878',
          dark: '#8F5F38',
        },
        steel: {
          DEFAULT: '#4C7A93', // secondary cool accent — instrument-panel blue
          light: '#6FA0BA',
        },
        mist: {
          DEFAULT: 'rgb(var(--c-mist) / <alpha-value>)',
          dim: 'rgb(var(--c-mist-dim) / <alpha-value>)',
          faint: 'rgb(var(--c-mist-faint) / <alpha-value>)',
        },
        success: '#6FAE8D',
        danger: '#C1614F',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(192,133,82,0.15), 0 8px 40px -8px rgba(192,133,82,0.25)',
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 20px 40px -20px rgba(0,0,0,0.6)',
      },
      backgroundImage: {
        'grid-fade': 'radial-gradient(circle at 50% 0%, rgba(192,133,82,0.08), transparent 60%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'dial-sweep': {
          '0%': { strokeDashoffset: 'var(--dash-total)' },
          '100%': { strokeDashoffset: 'var(--dash-final)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fade-in 0.5s ease-out both',
        'dial-sweep': 'dial-sweep 1.1s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
}
