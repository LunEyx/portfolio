import { defineConfig } from '@pandacss/dev'
import { badgeRecipe } from './src/components/ui/badge/badge.recipe'
import { sideNavigatorRecipe } from './src/components/ui/sideNavigator/sideNavigator.recipe'
import { timelineRecipe } from './src/components/ui/timeline/timeline.recipe'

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
        fonts: {
          mono: {
            value:
              "'ProggyClean', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
          },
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
        sideNavigator: sideNavigatorRecipe,
        timeline: timelineRecipe,
      },
    },
  },

  globalCss: {
    'html body': {
      backgroundColor: 'bg',
      color: 'fg',
      fontSize: { base: 'lg', md: 'xl', lg: '2xl' },
      fontFamily: '{fonts.mono}',
      overflowX: 'hidden',
    },
    'h1, h2': {
      textTransform: 'uppercase',
      fontWeight: 'bold',
      letterSpacing: '0.05em',
    },
    h1: {
      background: 'fg.emphasized',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline-block',
      fontSize: { base: '2xl', sm: '3xl', md: '4xl', lg: '5xl' },
    },
    '#hero h1': {
      fontSize: 'clamp(3rem, 10vw, 9rem)',
      letterSpacing: '0.05em',
    },
    h2: {
      fontSize: { base: '2xl', md: '3xl', lg: '4xl' },
    },
    '#hero h2': {
      fontSize: 'clamp(1.5rem, 5vw, 4.5rem)',
    },
    '#skill h2': {
      fontSize: { base: 'md', md: 'lg', lg: 'xl' },
      color: 'fg.primary',
    },
    h3: {
      color: 'fg.primary',
      fontWeight: 'bold',
      fontSize: { base: 'xl', md: '2xl', lg: '3xl' },
    },
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      padding: '10px 20px',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: 'bold',
      textDecoration: 'none',
      transition: 'all 0.2s ease-in-out',
      cursor: 'pointer',
      backgroundColor: 'colorPalette.500/15',
      color: 'colorPalette.400',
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
