// The subset of @marq-fpa/theme this site uses. The files beside this one are
// verbatim copies (see their headers and the README's "Theme" section). The
// cross-subdomain colour-mode cookie is deliberately left out: this site lives on
// github.io, not mtc-hub.com, so there is no shared choice to follow.
import './mui-augmentation';

export { brand, paletteTokens, shapeTokens, shadowTokens } from './tokens';
export { mtcTheme } from './theme';

/** Light / Dark / System, as `useColorScheme().mode` reports it. */
export type ColorMode = 'light' | 'dark' | 'system';
