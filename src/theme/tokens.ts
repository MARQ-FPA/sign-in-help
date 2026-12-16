// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/tokens.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

/**
 * Marquette design tokens — plug-and-play source of truth.
 *
 * Visual language: Flat 2.0 (tactile minimalism) — large radii, soft diffused
 * shadows, flat surfaces (iOS / Material 3 adjacent).
 *
 * When design guidance lands, swap these first:
 *   1. `brand`        — primary / secondary colors
 *   2. `fontFamily`   — typeface stack
 */

/** ─── SWAP ZONE: brand colors ───────────────────────────────────────────── */
export const brand = {
  /** Marquette RED — primary brand color (intranet header). */
  red: '#c8102e',
  /** Marquette INK — deep navy; secondary / structural color. */
  ink: '#12283b',
} as const;

/**
 * ─── SWAP ZONE: typeface ──────────────────────────────────────────────────
 * System UI first for organic iOS/Android feel. Replace when a licensed brand
 * face arrives from design guidance.
 */
export const fontFamily = [
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto',
  '"Helvetica Neue"',
  'Arial',
  'sans-serif',
].join(',');

/**
 * Flat 2.0 shape — generously rounded (Material 3 / modern iOS).
 * Controls stay round; cards/dialogs go larger still.
 */
export const shapeTokens = {
  /** Default MUI `shape.borderRadius` (inputs, small surfaces). */
  borderRadius: 16,
  /** Cards, dialogs, sheets, accordions. */
  cardRadius: 24,
  /** Buttons, chips, icon buttons — pill-adjacent. */
  controlRadius: 16,
  /** Fully rounded pills (chips, compact CTAs). */
  pillRadius: 999,
} as const;

/**
 * Soft diffused elevation — low opacity + large blur (tactile, not Material 1).
 * Dual-layer stacks read as ambient light rather than hard drop shadows.
 */
const soft = (
  a1: number,
  y1: number,
  b1: number,
  a2: number,
  y2: number,
  b2: number,
) =>
  `0 ${y1}px ${b1}px rgba(15, 23, 42, ${a1}), 0 ${y2}px ${b2}px rgba(15, 23, 42, ${a2})`;

export const shadowTokens = [
  'none',
  soft(0.03, 1, 2, 0.04, 4, 12),
  soft(0.04, 2, 4, 0.06, 8, 20),
  soft(0.045, 2, 6, 0.08, 12, 28),
  soft(0.05, 4, 8, 0.09, 16, 36),
  soft(0.055, 4, 10, 0.1, 20, 44),
  soft(0.06, 6, 12, 0.11, 24, 52),
  soft(0.065, 8, 14, 0.12, 28, 60),
  soft(0.07, 10, 16, 0.13, 32, 68),
  soft(0.075, 12, 18, 0.14, 36, 76),
  soft(0.08, 14, 20, 0.15, 40, 84),
  soft(0.085, 16, 22, 0.16, 44, 92),
  soft(0.09, 18, 24, 0.17, 48, 100),
  soft(0.095, 20, 26, 0.18, 52, 108),
  soft(0.1, 22, 28, 0.19, 56, 116),
  soft(0.105, 24, 30, 0.2, 60, 124),
  soft(0.11, 26, 32, 0.21, 64, 132),
  soft(0.115, 28, 34, 0.22, 68, 140),
  soft(0.12, 30, 36, 0.23, 72, 148),
  soft(0.125, 32, 38, 0.24, 76, 156),
  soft(0.13, 34, 40, 0.25, 80, 164),
  soft(0.135, 36, 42, 0.26, 84, 172),
  soft(0.14, 38, 44, 0.27, 88, 180),
  soft(0.145, 40, 46, 0.28, 92, 188),
  soft(0.15, 42, 48, 0.3, 96, 196),
] as const;

export const paletteTokens = {
  red: {
    light: '#e33350',
    main: brand.red,
    dark: '#9c0c24',
    contrastText: '#ffffff',
  },
  ink: {
    light: '#2e4964',
    main: brand.ink,
    dark: '#0b1a27',
    contrastText: '#ffffff',
  },
  accent: {
    light: '#5b8def',
    main: '#2f6fed',
    dark: '#1f4fc4',
    contrastText: '#ffffff',
  },
  /**
   * Soft neutral canvas — flat surfaces float via fill contrast + soft shadow,
   * not heavy borders.
   */
  neutral: {
    /** Light page canvas (cool, quiet). */
    50: '#f2f4f7',
    100: '#e8ecf1',
    200: '#d9e0e8',
    300: '#c5cdd8',
    400: '#98a4b3',
    500: '#6b7887',
    600: '#4c5765',
    700: '#343d49',
    800: '#1c2430',
    900: '#0f1419',
    950: '#080b10',
  },
  white: '#ffffff',
  darkInk: {
    main: '#8fa3b8',
    light: '#a8b8c8',
    textSecondary: '#b8c4d0',
  },
  semantic: {
    success: '#1b7f4b',
    warning: '#b26a00',
    error: '#c62828',
    info: '#2f6fed',
    darkSuccess: '#4caf50',
    darkWarning: '#e0a020',
    darkError: '#ef5350',
  },
  overlay: {
    main: 'rgba(0, 0, 0, 0.4)',
    hover: 'rgba(0, 0, 0, 0.55)',
  },
} as const;
