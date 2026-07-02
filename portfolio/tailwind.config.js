/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
        display: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        neon: {
          pink: '#FF6B9D',
          purple: '#C084FC',
          blue: '#60A5FA',
          green: '#4ADE80',
          yellow: '#FACC15',
          orange: '#FB923C',
        },
        dark: {
          900: '#0A0A0F',
          800: '#12121A',
          700: '#1A1A2E',
          600: '#252540',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'glitch': 'glitch 2s ease-in-out infinite',
        'typewriter': 'typewriter 3s steps(40) 1s forwards',
        'blink': 'blink 1s step-end infinite',
        'gradient': 'gradient 8s ease infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'spin-slow': 'spin 8s linear infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-up': 'slide-up 0.6s ease-out',
        'wiggle': 'wiggle 2s ease-in-out infinite',
        'drift-1': 'drift-1 22s ease-in-out infinite',
        'drift-2': 'drift-2 28s ease-in-out infinite',
        'drift-3': 'drift-3 35s ease-in-out infinite',
        'drift-4': 'drift-4 20s ease-in-out infinite',
        'drift-5': 'drift-5 30s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        typewriter: {
          'from': { width: '0' },
          'to': { width: '100%' },
        },
        blink: {
          '50%': { borderColor: 'transparent' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(192, 132, 252, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(192, 132, 252, 0.8), 0 0 40px rgba(192, 132, 252, 0.4)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        'drift-1': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(80px, -50px) scale(1.08)' },
          '66%': { transform: 'translate(-40px, 70px) scale(0.94)' },
        },
        'drift-2': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(-90px, 50px) scale(1.12)' },
          '66%': { transform: 'translate(50px, -70px) scale(0.92)' },
        },
        'drift-3': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '25%': { transform: 'translate(50px, 40px) scale(1.06)' },
          '50%': { transform: 'translate(100px, -30px) scale(0.96)' },
          '75%': { transform: 'translate(30px, -80px) scale(1.1)' },
        },
        'drift-4': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(-70px, -50px) scale(1.1)' },
        },
        'drift-5': {
          '0%, 100%': { transform: 'translate(0px, 0px) scale(1)' },
          '40%': { transform: 'translate(60px, 80px) scale(1.05)' },
          '80%': { transform: 'translate(-50px, 30px) scale(0.97)' },
        },
      },
    },
  },
  plugins: [],
}
