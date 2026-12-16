// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/palette.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

import type { PaletteOptions } from '@mui/material/styles';
import { paletteTokens } from './tokens';

const { red, ink, accent, neutral, white, darkInk, semantic, overlay } = paletteTokens;

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: red,
  secondary: ink,
  success: { main: semantic.success },
  warning: { main: semantic.warning },
  error: { main: semantic.error },
  info: accent,
  background: {
    // Quiet flat canvas — white paper floats with soft shadow, not hard borders.
    default: neutral[50],
    paper: white,
    chrome: white,
    overlay: overlay.main,
  },
  text: {
    primary: ink.dark,
    secondary: neutral[600],
  },
  divider: neutral[100],
  action: {
    hover: 'rgba(18, 40, 59, 0.04)',
    selected: 'rgba(200, 16, 46, 0.1)',
    focus: 'rgba(200, 16, 46, 0.14)',
  },
};

/**
 * Dark Flat 2.0: slightly lifted paper over a deep flat canvas; chrome stays
 * near-black. Primary.main is light red for outlined/text affordances.
 */
export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: { ...red, main: red.light, dark: red.main },
  secondary: { ...ink, main: darkInk.main, light: darkInk.light, dark: ink.light },
  success: { main: semantic.darkSuccess },
  warning: { main: semantic.darkWarning },
  error: { main: semantic.darkError },
  info: { ...accent, main: accent.light },
  background: {
    default: neutral[900],
    paper: neutral[800],
    chrome: neutral[950],
    overlay: overlay.main,
  },
  text: {
    primary: '#f3f5f7',
    secondary: darkInk.textSecondary,
  },
  divider: 'rgba(255, 255, 255, 0.08)',
  action: {
    hover: 'rgba(255, 255, 255, 0.06)',
    selected: 'rgba(227, 51, 80, 0.18)',
    focus: 'rgba(227, 51, 80, 0.24)',
  },
};
