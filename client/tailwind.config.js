// tailwind.config.js
module.exports = {
    // ... other configs
    theme: {
      extend: {
        keyframes: {
          fadeIn: {
            '0%': { opacity: 0, transform: 'translateY(10px)' },
            '100%': { opacity: 1, transform: 'translateY(0)' },
          },
          pulseSlow: {
            '0%, 100%': { transform: 'scale(1)' },
            '50%': { transform: 'scale(1.005)' }, // Only 0.5% scale for subtlety
          },
        },
        animation: {
          'fade-in': 'fadeIn 0.7s ease-out forwards',
          'pulse-slow': 'pulseSlow 20s ease-in-out infinite', // Very slow, continuous loop
        }
      },
    },
    // ... other configs
  }