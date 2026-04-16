import { defineSlotRecipe } from '@pandacss/dev'

export const timelineRecipe = defineSlotRecipe({
  className: 'timeline',
  description: 'Styles for the timeline stepper',
  slots: [
    'root',
    'list',
    'item',
    'trigger',
    'indicatorBox',
    'indicator',
    'separator',
    'company',
    'title',
    'description',
  ],
  base: {
    root: {
      '--steps-size': '1rem',
      '--steps-thickness': '1px',
      '--steps-gutter': '0.75rem',
      display: 'flex',
      width: 'full',
      _horizontal: {
        flexDirection: 'column',
        gap: '1rem',
      },
      _vertical: {
        flexDirection: 'row',
        minH: '20rem',
        gap: '3rem',
      },
    },
    list: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      _vertical: {
        flexDirection: 'column',
        alignItems: 'flex-start',
      },
    },
    item: {
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--steps-gutter)',
      flex: '1 0 0',
      w: 'full',
      _vertical: {
        alignItems: 'flex-start',
        paddingBottom: '4rem',
        _first: {
          '& .side-navigator__separator': {
            top: '50%',
            height: '50%',
          },
        },
        _last: {
          '& .side-navigator__separator': {
            height: '50%',
          },
        },
      },
    },
    trigger: {
      display: 'flex',
      alignItems: 'top',
      w: 'full',
      gap: '2rem',
      padding: 0,
      background: 'transparent',
      border: 'none',
      textAlign: 'start',
      borderRadius: '0.375rem',
    },
    indicatorBox: {
      position: 'relative',
      top: '0.8rem',
      display: 'flex',
      width: 'var(--steps-size)',
      height: 'var(--steps-size)',
      alignItems: 'center',
      justifyContent: 'center',
    },
    indicator: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      width: 'var(--steps-size)',
      height: 'var(--steps-size)',
      borderRadius: '9999px',
      border: 'var(--steps-thickness) solid fg.primary',
      background: 'fg.primary',
      color: 'fg.subtle',
      _current: {
        width: 'var(--steps-size)',
        height: 'var(--steps-size)',
      },
    },
    separator: {
      flex: 1,
      zIndex: -1,
      height: 'var(--steps-thickness)',
      background: 'fg.subtle',
      marginInline: 'var(--steps-gutter)',
      _vertical: {
        position: 'absolute',
        width: 'var(--steps-thickness)',
        height: 'full',
        top: '0.8rem',
        left: `calc(var(--steps-size) / 2 - 1px)`,
        marginInline: 0,
      },
    },
    company: {
      fontSize: { base: '2xl', md: '3xl', lg: '4xl' },
      fontWeight: 'bold',
    },
    title: {
      fontSize: { base: 'xl', md: '2xl', lg: '3xl' },
      fontWeight: 'bold',
      color: 'fg.primary',
    },
    description: {
      color: 'fg.subtle',
      '& svg': {
        color: 'fg.primary',
      },
    },
  },
})
