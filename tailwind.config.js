/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      backgroundImage: {
        "app-background": "url('/src/assets/Background.png')",
        certificate: "url('/src/assets/CerttificateBackground.png')",
      },
      colors: {
        iconColor: {
          DEFAULT: "rgba(56, 56, 56, 0.8)",
          dark: "#ffffff",
        },
        "brand-green": {
          DEFAULT: "#0d4d46",
          dark: "#1a8a7b",
        },
        card: {
          DEFAULT: "#1a1a1a",
          dark: "#1a1a1a",
        },
        cardBorder: {
          DEFAULT: "rgba(169, 169, 169, 0.1)",
          dark: "rgba(255, 255, 255, 0.2)",
        },
        secondaryCardBorder: {
          DEFAULT: "#ECEDF2",
          dark: "#4b4b4b",
        },
        dashBorder: {
          DEFAULT: "rgba(74, 80, 104, 0.2)",
          dark: "rgba(200, 200, 200, 0.3)",
        },
        textColor: {
          DEFAULT: "#747474",
          dark: "#d1d5db", // Matches text-gray-300
        },
        primaryText: {
          DEFAULT: "#383838",
          dark: "#ffffff",
        },
        hover: {
          DEFAULT: "rgba(82, 49, 120, 0.07)",
          dark: "rgba(120, 82, 160, 0.2)",
        },
        primaryBg: {
          DEFAULT: "rgba(82, 49, 120, 0.27)",
          dark: "rgba(60, 40, 90, 0.5)",
        },
        optionBg: {
          DEFAULT: "rgba(236, 237, 242, 1)",
          dark: "#2d2d2d",
        },
        primary: {
          light: "#3B82F6",
          DEFAULT: "#427A8A", // Matches var(--primaryBlue)
          dark: "#7b4db4",
        },
        secondary: {
          light: "#FBBF24",
          DEFAULT: "#7a49b3",
          dark: "#a678d2",
        },
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1380px",
        "2xl": "1536px",
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};