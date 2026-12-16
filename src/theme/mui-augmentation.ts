// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/mui-augmentation.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

/** Augment MUI palette with Marquette surface tokens. Side-effect import from package entry. */
export {};

declare module '@mui/material/styles' {
  interface TypeBackground {
    /**
     * Near-black chrome for AppBar / Drawer (dark) and solid paper for light
     * drawers. Prefer this over importing `paletteTokens.neutral[950]` in apps.
     */
    chrome: string;
    /** Scrim for media controls and overlays on imagery. */
    overlay: string;
  }
}
