/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode via class
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'serif': ['Playfair Display', 'Cormorant Garamond', 'serif'],
        'sans': ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#FAF8F5',
          100: '#F4EFE7', // Light Gold - subtle hover states
          200: '#E8DDCF',
          300: '#DCCBB7',
          400: '#D0B99F',
          500: '#B99B6B', // Main Gold - CTA, active states
          600: '#A68B5F',
          700: '#8B7450', // Dark Gold - text links on light backgrounds
          800: '#6F5D40',
          900: '#534630',
        },
        neutral: {
          50: '#F9F8F6',  // Page Background
          100: '#FFFFFF', // Surface Background
          200: '#F5F4F2',
          300: '#EAE8E4', // Subtle Borders
          400: '#D5D3CE',
          500: '#C0BDB8',
          600: '#8A8883',
          700: '#5A5A5A', // Secondary Text
          800: '#3D3D3D',
          900: '#1F1F1F', // Primary Text
        },
        semantic: {
          success: '#5B8A72',
          error: '#AC5252',
        },
        ink: {
          950: '#0C0A09',
          900: '#12100E',
          800: '#1A1613',
          700: '#241F1A',
        },
        espresso: '#1B1714',
        bone: '#F2EBDD',
        champagne: '#D8C29A',
        gradient: {
          gold: 'linear-gradient(135deg, #F4EFE7 0%, #B99B6B 100%)',
          dark: 'linear-gradient(135deg, #1F1F1F 0%, #3D3D3D 100%)',
          light: 'linear-gradient(135deg, #F9F8F6 0%, #FFFFFF 100%)',
        }
      },
      spacing: {
        'xs': '8px',
        'sm': '16px', 
        'md': '24px',
        'lg': '48px',
        'xl': '64px',
        'xxl': '96px',
        'xxxl': '128px',
      },
      maxWidth: {
        'container': '1440px',
      },
      boxShadow: {
        'subtle': '0 4px 12px rgba(31, 31, 31, 0.04)',
        'soft': '0 2px 8px rgba(31, 31, 31, 0.08)',
        'medium': '0 4px 16px rgba(31, 31, 31, 0.12)',
        'strong': '0 8px 32px rgba(31, 31, 31, 0.16)',
        'glow': '0 0 20px rgba(185, 155, 107, 0.3)',
        'glow-strong': '0 0 30px rgba(185, 155, 107, 0.5)',
        'inner-soft': 'inset 0 2px 4px rgba(31, 31, 31, 0.06)',
        'layered': '0 2px 4px rgba(31, 31, 31, 0.08), 0 4px 8px rgba(31, 31, 31, 0.06), 0 8px 16px rgba(31, 31, 31, 0.04)',
        'focus': '0 0 0 3px rgba(185, 155, 107, 0.2)',
      },
      animation: {
        'fade-in': 'fadeIn 1s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-in-out',
        'slide-down': 'slideDown 0.4s ease-in-out',
        'slide-left': 'slideLeft 0.4s ease-in-out',
        'slide-right': 'slideRight 0.4s ease-in-out',
        'bounce-gentle': 'bounceGentle 0.3s ease-in-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'ripple': 'ripple 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-2px)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '1' },
          '100%': { transform: 'scale(4)', opacity: '0' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-gold': 'linear-gradient(135deg, #F4EFE7 0%, #B99B6B 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1F1F1F 0%, #3D3D3D 100%)',
        'gradient-light': 'linear-gradient(135deg, #F9F8F6 0%, #FFFFFF 100%)',
        'gradient-overlay': 'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%)',
      },
    },
  },
  plugins: [],
}