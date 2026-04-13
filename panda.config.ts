import { defineConfig } from '@pandacss/dev'
import { badgeRecipe } from './src/components/ui/badge/badge.recipe'

export default defineConfig({
  // Whether to use css reset
  preflight: true,

  // Where to look for your css declarations
  include: ['./src/**/*.{js,jsx,ts,tsx}'],

  // Files to exclude
  exclude: [],

  // Useful for theme customization
  theme: {
    extend: {
      tokens: {
        colors: {
          blackDenim: { value: 'rgb(11,11,14)' },
        },
      },
      semanticTokens: {
        colors: {
          bg: {
            DEFAULT: { value: '{colors.blackDenim}' },
          },
          fg: {
            DEFAULT: { value: '{colors.stone.100}' },
            subtle: { value: '{colors.stone.400}' },
            primary: { value: '{colors.blue.500}' },
            secondary: { value: '{colors.blue.600}' },
            emphasized: { value: 'linear-gradient(45deg, {colors.white} 0%, {colors.blue.400} 100%)' },
          },
        },
      },
      recipes: {
        badge: badgeRecipe,
      },
    },
  },

  globalCss: {
    'html body': {
      backgroundColor: 'bg',
      color: 'fg',
    },
    'h2, h3': {
      textTransform: 'uppercase',
      fontWeight: 'bold',
    },
    h2: {
      background: 'fg.emphasized',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      display: 'inline-block',
      fontSize: { base: '2xl', md: '5xl' },
    },
    h3: {
      color: 'fg.secondary',
      fontSize: { base: 'xl', md: '3xl' },
    },
  },

  staticCss: {
    recipes: '*',
    css: [
      {
        properties: {
          colorPalette: ['stone', 'red', 'blue', 'green', 'amber', 'pink', 'purple'],
        },
      },
    ],
  },

  // Generates JSX utilities with options of React, Preact, Qwik, Solid, Vue
  jsxFramework: 'react',

  // The output directory for your css system
  outdir: 'styled-system',
})
