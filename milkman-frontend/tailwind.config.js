/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          cream: "#FEEAC9",
          peach: "#FFCDC9",
          coral: {
            light: "#FDACAC",
            DEFAULT: "#FD7979",
          }
        },
        analytics: {
          coral: '#FF8F8F',
          cream: '#FFF1CB',
          blue: '#C2E2FA',
          purple: '#B7A3E3',
        },
        brand: {
          primary: "#FD7979", // Warm Coral Red
          secondary: "#FDACAC", // Light Coral
          accent: "#f59e0b",
          surface: "#FEEAC9", // Light Cream
          glass: "rgba(255, 255, 255, 0.6)",
        },
        state: {
          success: "#10b981",
          warning: "#f59e0b",
          danger: "#ef4444",
          info: "#0ea5e9",
        }
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '24px',
      },
      boxShadow: {
        'soft': '0 6px 20px rgba(0, 0, 0, 0.06)',
        'premium': '0 10px 30px rgba(253, 172, 172, 0.15)', // Subtle coral tint
        'glass': '0 8px 24px rgba(15, 23, 42, 0.08)',
        'coral': '0 10px 30px rgba(253, 121, 121, 0.2)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backdropBlur: {
        'glass': '16px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
