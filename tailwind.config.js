/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        botanical: {
          deep: '#1C3A2B',        // Forest vine deep green
          leaf: '#2D5A43',        // Living leaf green
          stem: '#457358',        // Vine stem
          sage: '#6E8E7D',        // Muted sage
          moss: '#8FA89B',        // Pale moss
          sprout: '#A4C3B2',      // Fresh sprout green
          cream: '#FAF9F5',       // Living garden main background
          ecru: '#F3EFE6',        // Warm herbal paper
          linen: '#EBE7DC',       // Card border subtle
          sand: '#E4DFD3',        // Subtle border
          rose: '#D9737D',        // Wild blossom rose
          blossom: '#EFA6AF',     // Cherry blossom petal
          petal: '#F8D8DC',       // Soft petal pastel
          lavender: '#9A8CB0',    // Botanical lavender
          wisteria: '#C8BEDB',    // Soft wisteria
          coral: '#E26D5C',       // Coral poppy
          primrose: '#E8B86D',    // Golden pollen
          pollen: '#F5D07F',      // Golden primrose
        },
        brand: {
          primary: '#2D5A43',     // Deep botanical green for primary actions
          hover: '#1F4231',
          secondary: '#6E8E7D',   // Soft sage
          'secondary-hover': '#587465',
          accent: '#D9737D',      // Wild rose
        },
        surface: {
          main: '#FAF9F5',        // Soft cream
          card: '#FFFFFF',
          secondary: '#F4F1E8',   // Herbal warm cream
          sidebar: '#EDE9DE',
        },
        content: {
          primary: '#1A2920',     // Rich deep botanical slate
          secondary: '#455A4E',   // Warm foliage slate
          muted: '#7A9184',       // Soft sage
        },
        border: {
          DEFAULT: '#E4DFD3',
          subtle: '#EFECE3',
        },
        status: {
          success: '#2E7D56',
          warning: '#C9822B',
          error: '#C65454',
          info: '#3B6F8F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(28, 58, 43, 0.04)',
        card: '0 2px 8px -2px rgba(28, 58, 43, 0.06), 0 1px 3px -1px rgba(28, 58, 43, 0.04)',
        'card-hover': '0 12px 24px -4px rgba(28, 58, 43, 0.1), 0 4px 8px -2px rgba(28, 58, 43, 0.05)',
        'botanical': '0 8px 30px -6px rgba(45, 90, 67, 0.12)',
        dropdown: '0 12px 28px -4px rgba(28, 58, 43, 0.12), 0 6px 12px -3px rgba(28, 58, 43, 0.06)',
      },
      borderRadius: {
        'card': '14px',
        'card-lg': '18px',
      },
    },
  },
  plugins: [],
};
