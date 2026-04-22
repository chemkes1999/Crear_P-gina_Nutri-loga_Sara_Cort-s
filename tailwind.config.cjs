/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0b0f",
          900: "#12141c",
          800: "#1a1d28",
          700: "#242838",
          600: "#30354a",
          500: "#3c4259",
          400: "#4a506b",
          300: "#5d637d",
          200: "#7a8090",
          100: "#9ca0ad",
          50: "#c0c3cc"
        },
        sand: {
          50: "#fefefe",
          100: "#f9f7f2",
          200: "#f2ede3",
          300: "#e8dfd1",
          400: "#d9cbb8",
          500: "#c5b298",
          600: "#b0997a",
          700: "#9d8460",
          800: "#8a7152",
          900: "#6b563f"
        },
        leaf: {
          50: "#fdf4f8",
          100: "#f9e9f1",
          200: "#f1d5e5",
          300: "#e7b8d1",
          400: "#d98eb2",
          500: "#c87097",
          600: "#b15980",
          700: "#93486a",
          800: "#7a3f59",
          900: "#65364b"
        },
        berry: {
          50: "#fef2f7",
          100: "#fde6ef",
          200: "#facfdf",
          300: "#f5aec9",
          400: "#ee7da7",
          500: "#e05588",
          600: "#c63f71",
          700: "#a7335d",
          800: "#8a2f4f",
          900: "#742b45"
        },
        sage: {
          50: "#f8f5fa",
          100: "#f1ebf5",
          200: "#e5daed",
          300: "#d3bfdc",
          400: "#bc9fc8",
          500: "#a482b2",
          600: "#8c679a",
          700: "#74547f",
          800: "#614768",
          900: "#523d57"
        },
        cream: {
          50: "#fffdf9",
          100: "#fff9f0",
          200: "#faefdb",
          300: "#f2dfbf",
          400: "#e7cb9c",
          500: "#d9b276",
          600: "#c39a58",
          700: "#a17d45",
          800: "#85663c",
          900: "#6d5434"
        }
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "serif"],
        body: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      letterSpacing: {
        tightish: "-0.02em",
        tighter: "-0.025em",
        tight: "-0.01em"
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        drift: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" }
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" }
        }
      },
      animation: {
        rise: "rise 700ms cubic-bezier(.2,.8,.2,1) both",
        drift: "drift 8s ease-in-out infinite",
        fadeIn: "fadeIn 300ms ease-out",
        scaleIn: "scaleIn 200ms ease-out"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(12, 16, 28, 0.22)",
        subtle: "0 4px 20px rgba(0, 0, 0, 0.08)",
        gentle: "0 8px 32px rgba(0, 0, 0, 0.12)",
        premium: "0 20px 80px rgba(0, 0, 0, 0.15)",
        "premium-card": "0 20px 40px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.05)"
      },
      backdropBlur: {
        xs: '2px',
      },
      transitionDuration: {
        '250': '250ms',
        '400': '400ms'
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'in-out-quad': 'cubic-bezier(0.455, 0.03, 0.515, 0.955)'
      }
    }
  },
  plugins: []
};
