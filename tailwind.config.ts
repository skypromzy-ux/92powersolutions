import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:    '#0a1628',
        navy2:   '#0d1f3c',
        blue:    '#1a3a6b',
        elec:    '#00aaff',
        gold:    '#f5c518',
        'white-soft': '#f0f4ff',
        grey:    '#8fa0bb',
      },
      fontFamily: {
        bebas: ['var(--font-bebas)', 'sans-serif'],
        syne:  ['var(--font-syne)',  'sans-serif'],
        dm:    ['var(--font-dm)',    'sans-serif'],
      },
      animation: {
        'float-slow':   'float 8s ease-in-out infinite',
        'float-medium': 'float 6s ease-in-out infinite',
        'ticker':       'ticker 32s linear infinite',
        'pulse-glow':   'pulseGlow 2s ease-in-out infinite',
        'fade-up':      'fadeUp 0.8s ease both',
      },
      keyframes: {
        float:     { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-24px)' } },
        ticker:    { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        pulseGlow: { '0%,100%': { boxShadow: '0 0 0 0 rgba(0,170,255,0.6)' }, '50%': { boxShadow: '0 0 0 10px rgba(0,170,255,0)' } },
        fadeUp:    { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(160deg, #060e1f 0%, #0a1628 45%, #0d1f3c 100%)',
      },
    },
  },
  plugins: [],
}
export default config
