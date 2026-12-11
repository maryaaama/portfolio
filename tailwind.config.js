/** @type {import('tailwindcss').Config} */
const rtl = require('tailwindcss-rtl');

// Material 3 style color roles. The values live in styles/globals.css as
// CSS variables, so light and dark mode switch with the `dark` class.
const role = (name) => `rgb(var(--md-${name}) / <alpha-value>)`;

module.exports = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./styles/**/*.css",
  ],
  theme: {
    extend: {
      colors: {
        primary: role('primary'),
        'on-primary': role('on-primary'),
        'primary-container': role('primary-container'),
        'on-primary-container': role('on-primary-container'),
        tertiary: role('tertiary'),
        'on-tertiary': role('on-tertiary'),
        'tertiary-container': role('tertiary-container'),
        'on-tertiary-container': role('on-tertiary-container'),
        surface: role('surface'),
        'surface-container-lowest': role('surface-container-lowest'),
        'surface-container-low': role('surface-container-low'),
        'surface-container': role('surface-container'),
        'surface-container-high': role('surface-container-high'),
        'surface-container-highest': role('surface-container-highest'),
        'on-surface': role('on-surface'),
        'on-surface-variant': role('on-surface-variant'),
        outline: role('outline'),
        'outline-variant': role('outline-variant'),
        'inverse-surface': role('inverse-surface'),
        'inverse-on-surface': role('inverse-on-surface'),
      },
      fontFamily: {
        sans: ['"Segoe UI Variable Text"', '"Segoe UI"', 'Roboto', 'system-ui', '-apple-system', 'Helvetica', 'Arial', 'sans-serif'],
        fa: ['Vazirmatn', '"IRAN Rounded"', 'Tahoma', 'sans-serif'],
        IRANRounded: ['Vazirmatn', '"IRAN Rounded"', 'sans-serif'],
      },
      borderRadius: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '16px',
        xl: '28px',
      },
      boxShadow: {
        'elev-1': '0 1px 2px rgb(0 0 0 / .14), 0 1px 3px 1px rgb(0 0 0 / .06)',
        'elev-2': '0 1px 2px rgb(0 0 0 / .14), 0 2px 6px 2px rgb(0 0 0 / .08)',
        'elev-3': '0 4px 8px 3px rgb(0 0 0 / .08), 0 1px 3px rgb(0 0 0 / .14)',
      },
      transitionTimingFunction: {
        emphasized: 'cubic-bezier(.2, 0, 0, 1)',
      },
    },
  },
  plugins: [rtl],
};
