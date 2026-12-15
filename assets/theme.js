// Shared Tailwind (CDN) theme: teal / mint look & feel.
// "indigo" and "amber" are remapped to teal-family tones so each case study
// keeps its own accent while staying inside the same palette.
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      colors: {
        mint: { 50: '#f4fbf9', 100: '#e6f4f1', 200: '#cfeae4', 300: '#b3ddd5' },
        teal: {
          50: '#eef8f6', 100: '#d5efea', 200: '#ade0d7', 300: '#7ccbbf', 400: '#4bb0a3',
          500: '#2a9488', 600: '#1f7a70', 700: '#1b625b', 800: '#184f4a', 900: '#15413d', 950: '#0a2725',
        },
        indigo: {
          50: '#edf7f8', 100: '#d2ecee', 200: '#a9d9de', 300: '#74bec6', 400: '#429aa5',
          500: '#2b7f8b', 600: '#236774', 700: '#20545f', 800: '#1f4650', 900: '#1d3c45', 950: '#0e262d',
        },
        amber: {
          50: '#effaf4', 100: '#d8f2e4', 200: '#b4e4cc', 300: '#82cfac', 400: '#50b48a',
          500: '#2f9970', 600: '#217b5a', 700: '#1c624a', 800: '#194e3d', 900: '#164034', 950: '#0a241d',
        },
      },
    },
  },
};
