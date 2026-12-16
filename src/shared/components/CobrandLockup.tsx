import { Box } from '@mui/material';
import marquetteMark from '../../assets/brand/marquette-mark.png';
import canalBargeMark from '../../assets/brand/canal-barge-mark.png';

/**
 * Marquette | Canal Barge co-brand lockup, as `CobrandLockup` in @marq-fpa/ui draws
 * it (default partner). Copied rather than installed: see the README's "Theme"
 * section. Marks come from @marq-fpa/assets.
 */
export function CobrandLockup() {
  return (
    <Box
      role="img"
      aria-label="Marquette Transportation and Canal Barge"
      sx={{
        display: 'flex',
        alignItems: 'center',
        height: { xs: 36, sm: 44 },
        boxSizing: 'border-box',
      }}
    >
      <Box
        component="img"
        src={marquetteMark}
        alt=""
        sx={(t) => ({
          height: '100%',
          width: 'auto',
          display: 'block',
          // Source mark is white; invert to black on the light (white) header.
          filter: 'brightness(0)',
          ...t.applyStyles('dark', { filter: 'none' }),
        })}
      />
      <Box
        aria-hidden
        sx={{
          alignSelf: 'stretch',
          display: 'flex',
          alignItems: 'center',
          px: { xs: 1.25, sm: 1.75 },
        }}
      >
        <Box
          sx={(t) => ({
            width: 2,
            height: '72%',
            bgcolor: 'common.black',
            opacity: 0.35,
            borderRadius: 1,
            ...t.applyStyles('dark', { bgcolor: 'common.white', opacity: 0.45 }),
          })}
        />
      </Box>
      <Box
        component="img"
        src={canalBargeMark}
        alt=""
        sx={{ height: '100%', width: 'auto', display: 'block', borderRadius: '50%' }}
      />
    </Box>
  );
}
