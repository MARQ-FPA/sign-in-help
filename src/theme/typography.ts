// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/typography.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

import type { ThemeOptions } from '@mui/material/styles';
import { fontFamily } from './tokens';

/**
 * Clean, organic type — Flat 2.0 / system UI. Medium weights over heavy bold;
 * open tracking on body, slight negative tracking on display.
 * Font family is swappable via `fontFamily` in tokens.ts.
 */
export const typography: ThemeOptions['typography'] = {
  fontFamily,
  htmlFontSize: 16,
  h1: {
    fontSize: 'clamp(1.75rem, 4vw, 2.35rem)',
    fontWeight: 600,
    lineHeight: 1.12,
    letterSpacing: '-0.025em',
  },
  h2: {
    fontSize: 'clamp(1.45rem, 3vw, 1.85rem)',
    fontWeight: 600,
    lineHeight: 1.18,
    letterSpacing: '-0.022em',
  },
  h3: {
    fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)',
    fontWeight: 600,
    lineHeight: 1.22,
    letterSpacing: '-0.018em',
  },
  h4: {
    fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
    fontWeight: 600,
    lineHeight: 1.28,
    letterSpacing: '-0.015em',
  },
  h5: {
    fontSize: 'clamp(1.05rem, 1.8vw, 1.2rem)',
    fontWeight: 600,
    lineHeight: 1.35,
    letterSpacing: '-0.012em',
  },
  h6: {
    fontSize: '1.05rem',
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: '-0.01em',
  },
  subtitle1: {
    fontWeight: 600,
    lineHeight: 1.45,
    letterSpacing: '-0.01em',
    fontSize: '1.05rem',
  },
  subtitle2: {
    fontWeight: 500,
    lineHeight: 1.45,
    letterSpacing: '-0.005em',
  },
  body1: {
    fontWeight: 400,
    lineHeight: 1.65,
    letterSpacing: '-0.011em',
    fontSize: '1rem',
  },
  body2: {
    fontWeight: 400,
    lineHeight: 1.55,
    letterSpacing: '-0.008em',
    fontSize: '0.9rem',
  },
  caption: {
    fontWeight: 500,
    lineHeight: 1.4,
    letterSpacing: '0.01em',
    fontSize: '0.8rem',
  },
  overline: {
    fontWeight: 600,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    fontSize: '0.68rem',
    lineHeight: 1.3,
  },
  button: {
    fontWeight: 600,
    textTransform: 'none',
    letterSpacing: '-0.01em',
  },
};
