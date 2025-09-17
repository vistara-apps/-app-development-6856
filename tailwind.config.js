/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(220, 15%, 98%)',
        foreground: 'hsl(220, 13%, 20%)',
        muted: 'hsl(220, 14%, 50%)',
        'muted-foreground': 'hsl(220, 14%, 50%)',
        accent: 'hsl(180, 80%, 40%)',
        primary: 'hsl(240, 80%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          background: 'hsl(220, 13%, 9%)',
          surface: 'hsl(220, 13%, 14%)',
          foreground: 'hsl(220, 13%, 90%)',
          muted: 'hsl(220, 13%, 60%)',
        }
      },
      borderRadius: {
        lg: '12px',
        md: '8px',
        sm: '4px',
      },
      spacing: {
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(220, 13%, 20%, 0.08)',
        modal: '0 12px 28px hsla(220, 13%, 20%, 0.16)',
      },
      animation: {
        'fade-in': 'fadeIn 200ms cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 200ms cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}