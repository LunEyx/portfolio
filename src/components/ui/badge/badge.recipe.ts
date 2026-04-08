import { defineRecipe } from '@pandacss/dev'

export const badgeRecipe = defineRecipe({
  className: 'badge',
  description: 'Type styles for the badge component',
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    borderRadius: 'full',
    color: 'colorPalette.400',
    fontWeight: 'bold',
  },
  variants: {
    variant: {
      solid: {
        backgroundColor: 'colorPalette.500/15',
      },
      outline: {
        backgroundColor: 'colorPalette.500/15',
        borderColor: 'colorPalette.500',
        borderWidth: '1px',
      },
    },
    size: {
      sm: {
        fontSize: 'xs',
        px: 3,
        py: 1.5,
        gap: '0.5',
        _icon: { boxSize: '2.5' },
      },
      md: {
        fontSize: 'sm',
        px: 4,
        py: 2,
        gap: '1',
        _icon: { boxSize: '3' },
      },
      lg: {
        fontSize: 'md',
        px: 4,
        py: 2,
        gap: '1',
        _icon: { boxSize: '3.5' },
      },
    },
  },
  defaultVariants: {
    variant: 'solid',
    size: 'md',
  },
})
