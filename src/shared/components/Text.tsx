import type { ReactNode } from 'react';
import { Box, Typography } from '@mui/material';

/** A button or label exactly as it appears on screen: Tap <Ui>Next</Ui>. */
export function Ui({ children }: { children: ReactNode }) {
  return (
    <Box component="strong" sx={{ fontWeight: 650, color: 'text.primary' }}>
      {children}
    </Box>
  );
}

/** The title of a screen the reader will see: On <Screen>More information required</Screen>… */
export function Screen({ children }: { children: ReactNode }) {
  return <>“{children}”</>;
}

export function P({ children }: { children: ReactNode }) {
  return (
    <Typography variant="body1" sx={{ color: 'text.secondary', '& + &': { mt: 1.25 } }}>
      {children}
    </Typography>
  );
}

/** A numbered list of sub-steps inside one step. */
export function Steps({ children }: { children: ReactNode }) {
  return (
    <Box
      component="ol"
      sx={{
        m: 0,
        pl: 0,
        listStyle: 'none',
        counterReset: 'sub',
        display: 'grid',
        gap: 1.25,
        '& > li': {
          counterIncrement: 'sub',
          position: 'relative',
          pl: 4,
          typography: 'body1',
          color: 'text.secondary',
          '&::before': {
            content: 'counter(sub)',
            position: 'absolute',
            left: 0,
            top: '0.1em',
            width: 24,
            height: 24,
            borderRadius: '50%',
            display: 'grid',
            placeItems: 'center',
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'secondary.main',
            bgcolor: 'action.hover',
          },
        },
      }}
    >
      {children}
    </Box>
  );
}

/** A plain bullet list. */
export function Bullets({ children }: { children: ReactNode }) {
  return (
    <Box
      component="ul"
      sx={{
        m: 0,
        pl: 2.5,
        display: 'grid',
        gap: 1,
        '& > li': { typography: 'body1', color: 'text.secondary', pl: 0.5 },
        '& > li::marker': { color: 'primary.main' },
      }}
    >
      {children}
    </Box>
  );
}
