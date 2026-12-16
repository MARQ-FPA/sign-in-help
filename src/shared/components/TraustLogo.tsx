import { Box } from '@mui/material';
import traustLogo from '../../assets/brand/traust-logo.png';
import traustLogoDark from '../../assets/brand/traust-logo-dark.png';

const LOGO_SX = {
  height: { xs: 36, sm: 44 },
  width: 'auto',
} as const;

/**
 * Traust Marine Transportation logo for the header. Two files rather than a CSS
 * filter: the wordmark turns white in dark mode but the red badge must stay red.
 * Both were cut from the logo strip in the source PDFs (see the README).
 */
export function TraustLogo() {
  return (
    <Box role="img" aria-label="Traust Marine Transportation" sx={{ display: 'flex' }}>
      <Box
        component="img"
        src={traustLogo}
        alt=""
        width={277}
        height={75}
        sx={(t) => ({
          ...LOGO_SX,
          display: 'block',
          ...t.applyStyles('dark', { display: 'none' }),
        })}
      />
      <Box
        component="img"
        src={traustLogoDark}
        alt=""
        width={277}
        height={75}
        sx={(t) => ({
          ...LOGO_SX,
          display: 'none',
          ...t.applyStyles('dark', { display: 'block' }),
        })}
      />
    </Box>
  );
}
