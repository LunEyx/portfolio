import { defineSlotRecipe } from '@pandacss/dev'

export const sideNavigatorRecipe = defineSlotRecipe({
  className: 'side-navigator',
  description: 'Styles for the side navigation stepper',
  slots: ['root', 'list', 'item', 'trigger', 'indicatorBox', 'indicator', 'separator', 'title'],
  base: {
    root: {
      '--steps-size': '1rem',
      '--steps-thickness': '2px',
      '--steps-gutter': '0.75rem',
      display: 'flex',
      width: '150px',
      maxWidth: '32rem',
      _horizontal: {
        flexDirection: 'column',
        gap: '1rem',
      },
      _vertical: {
        flexDirection: 'row',
        minH: '20rem',
        gap: '3rem',
      },
      fontSize: 'md',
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
      _vertical: {
        alignItems: 'flex-start',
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
      alignItems: 'center',
      gap: '0.75rem',
      padding: 0,
      background: 'transparent',
      border: 'none',
      textAlign: 'start',
      cursor: 'pointer',
      borderRadius: '0.375rem',
      focusVisibleRing: 'outside',
      focusVisibleRingColor: 'fg.seconary',
      focusVisibleRingWidth: '2px',
      focusVisibleRingStyle: 'solid',
      focusVisibleRingOffset: '2px',
      _current: {
        color: 'fg.primary',
        fontWeight: 'bold',
        textShadow: '0 0 12px rgba(122, 162, 247, 0.5)',
        transition: 'color 0.4s ease-in, text-shadow 0.4s ease-in',
        '& [data-part=indicator]': {
          boxShadow: '0 0 0.25rem #7dcfff, 0 0 0.75rem rgba(122, 162, 247, 0.5)',
        },
      },
      _hover: {
        fontWeight: 'bold',
        textShadow: '0 0 8px rgba(192, 202, 245, 0.3)',
        transition: 'box-shadow 0.4s ease-in',
        '& [data-part=indicator]': {
          boxShadow: '0 0 0.25rem #7dcfff, 0 0 0.75rem rgba(122, 162, 247, 0.5)',
        },
      },
    },
    indicatorBox: {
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
      border: '1px solid',
      borderColor: 'fg.primary',
      background: 'bg',
      color: 'fg.subtle',
      _current: {
        width: 'var(--steps-size)',
        height: 'var(--steps-size)',
        background: 'fg.primary',
      },
    },
    separator: {
      zIndex: -1,
      flex: 1,
      height: 'var(--steps-thickness)',
      background: 'fg.primary',
      marginInline: 'var(--steps-gutter)',
      _vertical: {
        position: 'absolute',
        width: 'var(--steps-thickness)',
        height: 'full',
        left: `calc(var(--steps-size) / 2 - 1px)`,
        marginInline: 0,
      },
    },
  },
})
