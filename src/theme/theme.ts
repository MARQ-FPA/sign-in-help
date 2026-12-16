// Copied verbatim from MARQ-FPA/mtc-frontend packages/theme/src/theme.ts @ 39edddc3.
// Do not restyle here: change it upstream in @marq-fpa/theme, then re-copy (see README).

import {
  createTheme,
  type PaletteOptions,
  type Theme,
  type ThemeOptions,
} from '@mui/material/styles';
import { mtcComponents } from './components';
import { darkPalette, lightPalette } from './palette';
import { shadowTokens, shapeTokens } from './tokens';
import { typography } from './typography';

export type ThemeMode = 'light' | 'dark';

/**
 * Dual color-scheme Marquette base (MUI-recommended `colorSchemes` API).
 * Mode switching is runtime via ThemeProvider + useColorScheme — not by swapping
 * two separate theme objects.
 */
function mtcThemeOptions(): ThemeOptions {
  return {
    colorSchemes: {
      light: { palette: lightPalette },
      dark: { palette: darkPalette },
    },
    typography,
    spacing: 8,
    shape: { borderRadius: shapeTokens.borderRadius },
    shadows: [...shadowTokens] as ThemeOptions['shadows'],
    components: mtcComponents,
  };
}

function resolveOverrides(
  modeOrOverrides: ThemeMode | ThemeOptions = {},
  maybeOverrides: ThemeOptions = {},
): ThemeOptions {
  // Legacy: createAppTheme('light', overrides) — mode is ignored; colorSchemes
  // carry both palettes and ThemeProvider/useColorScheme pick the active one.
  return typeof modeOrOverrides === 'string' ? maybeOverrides : modeOrOverrides;
}

/** The `palette` of a colorSchemes entry, which MUI also allows to be `true`. */
function schemePalette(scheme: unknown): PaletteOptions | undefined {
  return scheme && typeof scheme === 'object' && 'palette' in scheme
    ? ((scheme as { palette?: PaletteOptions }).palette ?? undefined)
    : undefined;
}

/**
 * Compose the base + an app's overrides into ONE options object.
 *
 * Both parts matter. A bare `palette` override is applied to *both* schemes: MUI
 * would otherwise put it on the default (light) scheme only and rebuild dark from
 * its own input, so the §6.6 per-app accent seam would silently half-work. And the
 * schemes must be composed here rather than passed as a second `createTheme`
 * argument, because extra arguments are merged onto the already-built theme and
 * never reach `colorSchemes` at all. An explicit `colorSchemes` entry still wins
 * over the bare `palette`.
 */
function composeOptions(overrides: ThemeOptions): [ThemeOptions, ThemeOptions] {
  const { palette, colorSchemes, ...rest } = overrides;
  return [
    {
      ...mtcThemeOptions(),
      colorSchemes: {
        light: { palette: { ...lightPalette, ...palette, ...schemePalette(colorSchemes?.light) } },
        dark: { palette: { ...darkPalette, ...palette, ...schemePalette(colorSchemes?.dark) } },
      },
    },
    rest,
  ];
}

/**
 * Build the Marquette MUI theme (both light + dark color schemes), deep-merged
 * with an app's narrow overrides (§6.6). Apps never hand-roll createTheme.
 *
 * Accepts the legacy `(mode, overrides)` signature so existing call sites keep
 * compiling; `mode` is unused under the colorSchemes model.
 */
export function createAppTheme(
  modeOrOverrides: ThemeMode | ThemeOptions = {},
  maybeOverrides: ThemeOptions = {},
): Theme {
  const [options, rest] = composeOptions(resolveOverrides(modeOrOverrides, maybeOverrides));
  return createTheme(options, rest);
}

/** Same as createAppTheme — preferred name for the shared platform theme. */
export function createMtcTheme(
  modeOrOverrides: ThemeMode | ThemeOptions = {},
  maybeOverrides: ThemeOptions = {},
): Theme {
  return createAppTheme(modeOrOverrides, maybeOverrides);
}

/**
 * Dual color-scheme Marquette theme. Pass to ThemeProvider; toggle with
 * useColorScheme(). Prefer this over swapping lightTheme/darkTheme objects.
 */
export const mtcTheme: Theme = createMtcTheme();

// There is deliberately no `lightTheme` / `darkTheme` export. Under the
// colorSchemes model a single theme carries both palettes and resolves to light,
// so a `darkTheme` alias rendered LIGHT — a silent trap. Use `mtcTheme` and switch
// with `useColorScheme()`.
