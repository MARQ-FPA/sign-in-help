// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/components.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

import type { ThemeOptions } from '@mui/material/styles';
import { paletteTokens, shapeTokens } from './tokens';

/** Hover polish only when the pointer can hover (no sticky mobile states). */
const hoverCapable = '@media (hover: hover) and (pointer: fine)';

/**
 * Flat 2.0 component language: large radii, flat fills, soft ambient shadows,
 * borderless cards that float on the canvas (Material 3 / modern iOS).
 */
export const mtcComponents: ThemeOptions['components'] = {
  MuiCssBaseline: {
    styleOverrides: (theme) => ({
      html: {
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        textRendering: 'optimizeLegibility',
        textSizeAdjust: '100%',
      },
      body: {
        margin: 0,
        minHeight: '100vh',
        backgroundColor: theme.palette.background.default,
        color: theme.palette.text.primary,
        WebkitTapHighlightColor: 'transparent',
      },
      '::selection': {
        backgroundColor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
      },
      '*::-webkit-scrollbar': {
        width: 8,
        height: 8,
      },
      '*::-webkit-scrollbar-thumb': {
        backgroundColor:
          theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.18)' : 'rgba(15,23,42,0.18)',
        borderRadius: shapeTokens.pillRadius,
      },
      '*::-webkit-scrollbar-track': {
        backgroundColor: 'transparent',
      },
      // Windows Chromium draws increment/decrement arrows on classic scrollbars
      // once any `::-webkit-scrollbar` width is set. Width/height 0 is required;
      // `display: none` alone is not enough in every Chromium build.
      '*::-webkit-scrollbar-button': {
        display: 'none',
        width: 0,
        height: 0,
      },
      '*::-webkit-scrollbar-corner': {
        backgroundColor: 'transparent',
      },
      /*
       * Native date/time inputs, made usable on iOS Safari.
       *
       * Safari sizes these controls to their *rendered value* rather than to the
       * box we give them. With no value there is nothing to render, so the
       * content box collapses to roughly zero height — the outline still draws,
       * so the field looks normal, but the tappable control inside it is not
       * really there. On older iOS that reads as "the empty date field does
       * nothing when you tap it"; taps land on the wrapper and never reach the
       * input. Newer iOS sizes it well enough to be tappable, which is why the
       * same markup behaves differently across phones.
       *
       * Pinning a min-height on the value pseudo-element keeps the box open when
       * the field is empty, so there is always something to hit. `text-align`
       * undoes Safari's centring so a filled value lines up with every other
       * input. The height matches MUI's own single-line input (1.4375em).
       *
       * Deliberately NOT setting `-webkit-appearance: none` here: it strips the
       * control down on iOS and takes the picker with it.
       *
       * This does not give the empty field a placeholder — a native date input
       * cannot carry one, and iOS renders nothing where Chrome shows a format
       * hint. Keep the label shrunk (`slotProps={{ inputLabel: { shrink: true } }}`)
       * so an empty field is still identifiable.
       */
      'input[type="date"], input[type="time"], input[type="datetime-local"], input[type="month"], input[type="week"]':
        {
          minHeight: '1.4375em',
        },
      '::-webkit-date-and-time-value': {
        minHeight: '1.4375em',
        textAlign: 'left',
      },
      /* Safari puts the fields in a flex row that shrinks; keep it full width. */
      '::-webkit-datetime-edit': {
        display: 'block',
        padding: 0,
      },
    }),
  },

  MuiButton: {
    defaultProps: { disableElevation: true },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        fontWeight: 600,
        minHeight: 44,
        paddingInline: 20,
        [theme.breakpoints.down('sm')]: {
          minHeight: 48,
        },
      }),
      sizeSmall: ({ theme }) => ({
        borderRadius: 14,
        paddingInline: 14,
        minHeight: 36,
        [theme.breakpoints.down('sm')]: {
          minHeight: 40,
        },
      }),
      sizeMedium: {
        paddingInline: 22,
      },
      sizeLarge: {
        borderRadius: 18,
        minHeight: 52,
        paddingInline: 28,
      },
      contained: {
        boxShadow: 'none',
      },
      // Soft tonal surface — Material 3 “filled tonal” feel without a new variant.
      outlined: ({ theme }) => ({
        borderWidth: 0,
        backgroundColor:
          theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(18, 40, 59, 0.06)',
        color:
          theme.palette.mode === 'dark' ? theme.palette.common.white : theme.palette.secondary.dark,
        '&:hover': {
          borderWidth: 0,
          backgroundColor:
            theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(18, 40, 59, 0.1)',
        },
      }),
      text: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        '&:hover': {
          backgroundColor: theme.palette.action.hover,
        },
      }),
    },
    variants: [
      {
        props: { variant: 'contained', color: 'primary' },
        style: ({ theme }) => ({
          ...theme.applyStyles('dark', {
            backgroundColor: paletteTokens.red.main,
            '&:hover': {
              backgroundColor: paletteTokens.red.dark,
            },
          }),
        }),
      },
    ],
  },

  MuiAppBar: {
    // Flat white/paper header (light) — brand red is the underline accent, not the fill.
    defaultProps: { elevation: 0, color: 'default' },
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        backgroundImage: 'none',
        color: theme.palette.text.primary,
        boxShadow: 'none',
        borderBottom: `1px solid ${theme.palette.divider}`,
        '&::after': {
          content: '""',
          position: 'absolute',
          left: '12%',
          right: '12%',
          bottom: 0,
          height: 2,
          borderRadius: shapeTokens.pillRadius,
          // Brand red accent on the white bar (both schemes).
          background: 'linear-gradient(90deg, transparent, rgba(200,16,46,0.9), transparent)',
        },
        ...theme.applyStyles('dark', {
          backgroundColor: theme.palette.background.chrome,
          color: theme.palette.common.white,
          borderBottomColor: 'rgba(255,255,255,0.06)',
        }),
      }),
    },
  },

  MuiToolbar: {
    styleOverrides: {
      root: ({ theme }) => ({
        gap: theme.spacing(0.75),
        [theme.breakpoints.down('sm')]: {
          paddingLeft: theme.spacing(1.5),
          paddingRight: theme.spacing(1.5),
        },
      }),
    },
  },

  MuiDrawer: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRight: 'none',
        boxShadow: theme.shadows[4],
        ...theme.applyStyles('dark', {
          backgroundColor: theme.palette.background.chrome,
          backgroundImage: 'none',
          boxShadow: 'none',
          borderRight: '1px solid rgba(255,255,255,0.06)',
        }),
      }),
    },
  },

  MuiCard: {
    // Flat 2.0: elevation via soft shadow, not outlined stroke.
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.cardRadius,
        border: 'none',
        backgroundImage: 'none',
        backgroundColor: theme.palette.background.paper,
        boxShadow: theme.shadows[2],
        transition: theme.transitions.create(['box-shadow', 'transform'], {
          duration: theme.transitions.duration.shorter,
        }),
        [hoverCapable]: {
          '&:hover': {
            boxShadow: theme.shadows[4],
            transform: 'translateY(-2px)',
          },
        },
      }),
    },
  },

  MuiCardContent: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: theme.spacing(2.5),
        '&:last-child': {
          paddingBottom: theme.spacing(2.5),
        },
        [theme.breakpoints.down('sm')]: {
          padding: theme.spacing(2),
          '&:last-child': {
            paddingBottom: theme.spacing(2),
          },
        },
      }),
    },
  },

  MuiCardActionArea: {
    styleOverrides: {
      root: {
        borderRadius: 'inherit',
      },
      focusHighlight: {
        borderRadius: 'inherit',
      },
    },
  },

  MuiPaper: {
    defaultProps: { elevation: 0 },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
      },
      rounded: { borderRadius: shapeTokens.cardRadius },
      elevation1: ({ theme }) => ({
        boxShadow: theme.shadows[1],
      }),
      elevation2: ({ theme }) => ({
        boxShadow: theme.shadows[2],
      }),
      outlined: ({ theme }) => ({
        // Soft tonal outline when apps still request outlined paper.
        border: 'none',
        boxShadow: theme.shadows[1],
      }),
    },
  },

  MuiDialog: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: shapeTokens.cardRadius,
        boxShadow: theme.shadows[8],
        border: 'none',
        margin: theme.spacing(2),
        width: `calc(100% - ${theme.spacing(4)})`,
        ...theme.applyStyles('dark', {
          backgroundColor: theme.palette.background.paper,
          backgroundImage: 'none',
        }),
      }),
    },
  },

  MuiDialogTitle: {
    styleOverrides: {
      root: ({ theme }) => ({
        fontWeight: 600,
        letterSpacing: '-0.015em',
        paddingTop: theme.spacing(2.5),
        paddingBottom: theme.spacing(1),
      }),
    },
  },

  MuiAccordion: {
    defaultProps: {
      disableGutters: true,
      elevation: 0,
    },
    styleOverrides: {
      root: ({ theme }) => ({
        marginBottom: theme.spacing(1.25),
        border: 'none',
        borderRadius: `${shapeTokens.cardRadius}px !important`,
        overflow: 'hidden',
        backgroundColor: theme.palette.background.paper,
        backgroundImage: 'none',
        boxShadow: theme.shadows[2],
        transition: theme.transitions.create(['box-shadow', 'transform'], {
          duration: theme.transitions.duration.shorter,
        }),
        '&::before': { display: 'none' },
        [hoverCapable]: {
          '&:hover': {
            boxShadow: theme.shadows[3],
          },
        },
        '&.Mui-expanded': {
          boxShadow: theme.shadows[3],
        },
      }),
    },
  },

  MuiAccordionSummary: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        minHeight: 56,
        paddingInline: theme.spacing(2.5),
        [theme.breakpoints.down('sm')]: {
          minHeight: 56,
          paddingInline: theme.spacing(2),
        },
      }),
      content: {
        marginTop: 12,
        marginBottom: 12,
      },
    },
  },

  MuiAccordionDetails: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: theme.palette.background.paper,
        padding: theme.spacing(0, 2.5, 2.5),
        [theme.breakpoints.down('sm')]: {
          padding: theme.spacing(0, 2, 2),
        },
      }),
    },
  },

  MuiChip: {
    styleOverrides: {
      root: {
        fontWeight: 600,
        borderRadius: shapeTokens.pillRadius,
      },
    },
  },

  MuiTextField: {
    defaultProps: { size: 'small', variant: 'outlined' },
  },

  MuiOutlinedInput: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        backgroundColor:
          theme.palette.mode === 'light' ? theme.palette.common.white : 'rgba(255,255,255,0.04)',
        transition: theme.transitions.create(['background-color', 'border-color']),
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: theme.palette.text.secondary,
        },
        // The focus glow is a drop-shadow on the notched outline, not a box-shadow on
        // the root. A drop-shadow follows what the outline actually paints, so it has
        // the same gap for the floating label that the border does. A root box-shadow
        // has no gap: it ran straight behind the label, red on red (#584).
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderWidth: 1,
          borderColor: theme.palette.primary.main,
          filter: `drop-shadow(0 0 2px ${
            theme.palette.mode === 'dark' ? 'rgba(227, 51, 80, 0.9)' : 'rgba(200, 16, 46, 0.55)'
          }) drop-shadow(0 0 3px ${
            theme.palette.mode === 'dark' ? 'rgba(227, 51, 80, 0.5)' : 'rgba(200, 16, 46, 0.3)'
          })`,
        },
      }),
      notchedOutline: ({ theme }) => ({ borderColor: theme.palette.divider }),
    },
  },

  MuiLink: {
    defaultProps: { underline: 'hover' },
    styleOverrides: {
      root: ({ theme }) => ({
        color: theme.palette.primary.main,
        fontWeight: 600,
      }),
    },
  },

  MuiListSubheader: {
    styleOverrides: {
      root: ({ theme }) => ({
        lineHeight: 1.3,
        backgroundColor: 'transparent',
        color: theme.palette.text.secondary,
        fontSize: '0.68rem',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        borderBottom: 'none',
        paddingBottom: theme.spacing(0.75),
      }),
    },
  },

  MuiListItemButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        minHeight: 48,
        '&.Mui-selected': {
          backgroundColor: theme.palette.action.selected,
          '&:hover': {
            backgroundColor: theme.palette.action.selected,
          },
        },
      }),
    },
  },

  MuiIconButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        [theme.breakpoints.down('sm')]: {
          padding: 12,
        },
      }),
    },
  },

  MuiAlert: {
    defaultProps: { variant: 'standard' },
    styleOverrides: {
      root: ({ theme }) => ({
        borderRadius: shapeTokens.controlRadius,
        border: 'none',
        boxShadow: theme.shadows[1],
      }),
    },
  },

  MuiTooltip: {
    defaultProps: { arrow: true, enterTouchDelay: 400 },
    styleOverrides: {
      tooltip: ({ theme }) => ({
        fontWeight: 500,
        fontSize: '0.75rem',
        borderRadius: 10,
        padding: '8px 12px',
        backgroundColor:
          theme.palette.mode === 'dark' ? paletteTokens.neutral[700] : theme.palette.grey[800],
      }),
    },
  },

  MuiMenu: {
    styleOverrides: {
      paper: ({ theme }) => ({
        borderRadius: 18,
        border: 'none',
        backgroundImage: 'none',
        boxShadow: theme.shadows[5],
        marginTop: theme.spacing(0.75),
        padding: theme.spacing(0.75),
      }),
    },
  },

  MuiMenuItem: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        minHeight: 44,
        marginBlock: 2,
      },
    },
  },

  MuiDivider: {
    styleOverrides: {
      root: ({ theme }) => ({
        borderColor: theme.palette.divider,
      }),
    },
  },

  MuiContainer: {
    defaultProps: {
      maxWidth: 'lg',
    },
  },
};
