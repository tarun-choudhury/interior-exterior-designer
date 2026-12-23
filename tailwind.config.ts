import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  // No stuck hover states after a tap on touch screens
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      fontFamily: {
        sans: [
          'var(--font-rupee)',
          'var(--font-body)',
          'ui-sans-serif',
          'system-ui',
          'sans-serif'
        ],
        serif: ['var(--font-display)', 'Georgia', 'ui-serif', 'serif']
      },
      // Warm Gallery palette, split 60-30-10 like before
      colors: {
        60: {
          light: '#FAF7F2', // Ivory, page background
          DEFAULT: '#E8E1D7', // Stone, borders and panels
          dark: '#2A211C' // Walnut, body text
        },
        30: {
          light: '#6B5E55', // Taupe, muted text
          DEFAULT: '#8A3A3E', // Claret, accent, links and buttons
          dark: '#6E2D31' // Deep claret, hover and error text
        },
        10: {
          DEFAULT: '#F1E6D4', // Sand, highlights and selected items
          dark: '#E3D3B8' // Darker sand, hover on highlights
        }
      },
      maxWidth: {
        site: '80rem'
      }
    }
  }
}
export default config
