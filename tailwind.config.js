/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    fontFamily: {
      sans: ['Inter', 'DM Sans', 'system-ui', 'sans-serif'],
    },
    extend: {
      colors: {
        // CSS Variable based colors for light/dark mode
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))'
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))'
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))'
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',

        // CourseMate Brand Colors
        primary: {
          '50': '#e9eaf5',
          '100': '#dde0ef',
          '200': '#b9bfdf',
          '300': '#1e2f97',
          '400': '#1b2a88',
          '500': '#182679',
          '600': '#172371',
          '700': '#121c5b',
          '800': '#0d1544',
          '900': '#0b1035',
          light: '#e9eaf5',
          DEFAULT: '#1e2f97',
          foreground: 'hsl(var(--primary-foreground))'
        },
        secondary: {
          '50': '#e8f6fd',
          '100': '#ddf2fc',
          '200': '#b8e4f9',
          '300': '#1aa7ec',
          '400': '#1796d4',
          '500': '#1586bd',
          '600': '#147db1',
          '700': '#10648e',
          '800': '#0c4b6a',
          '900': '#093a53',
          light: '#e8f6fd',
          DEFAULT: '#1aa7ec',
          foreground: 'hsl(var(--secondary-foreground))'
        },
        neutral: {
          '50': '#fefefe',
          '100': '#fdfefd',
          '200': '#fafdfc',
          '300': '#f0f7f4',
          '400': '#d8dedc',
          '500': '#c0c6c3',
          '600': '#b4b9b7',
          '700': '#909492',
          '800': '#6c6f6e',
          '900': '#545655',
          light: '#fefefe',
          bg: '#FAFAFA',
          DEFAULT: '#c0c6c3'
        },
        grey: {
          '50': '#efefef',
          '100': '#e7e7e7',
          '200': '#cecece',
          '300': '#616161',
          '400': '#575757',
          '500': '#4e4e4e',
          '600': '#494949',
          '700': '#3a3a3a',
          '800': '#2c2c2c',
          '900': '#222222',
          light: '#efefef',
          DEFAULT: '#616161'
        },
        warning: {
          '50': '#fff8e6',
          '100': '#fff4d9',
          '200': '#ffe9b0',
          '300': '#ffb800',
          '400': '#e6a600',
          '500': '#cc9300',
          '600': '#bf8a00',
          '700': '#996e00',
          '800': '#735300',
          '900': '#594000',
          light: '#fff8e6',
          DEFAULT: '#ffb800'
        },
        success: {
          '50': '#e6f8f0',
          '100': '#d9f5e9',
          '200': '#b1ead2',
          '300': '#02ba6d',
          '400': '#02a762',
          '500': '#029557',
          '600': '#028c52',
          '700': '#017041',
          '800': '#015431',
          '900': '#014126',
          light: '#e6f8f0',
          DEFAULT: '#02ba6d'
        },
        error: {
          '50': '#ffecec',
          '100': '#ffe2e2',
          '200': '#ffc3c3',
          '300': '#ff3f3f',
          '400': '#e63939',
          '500': '#cc3232',
          '600': '#bf2f2f',
          '700': '#992626',
          '800': '#731c1c',
          '900': '#591616',
          light: '#ffecec',
          DEFAULT: '#ff3f3f'
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(30, 47, 151, 0.4)' },
          '50%': { boxShadow: '0 0 30px rgba(30, 47, 151, 0.6)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.5s ease-out',
        'slide-in': 'slide-in 0.3s ease-out',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
