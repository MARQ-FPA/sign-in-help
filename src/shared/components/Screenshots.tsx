import { useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import ZoomInIcon from '@mui/icons-material/ZoomIn';
import {
  Box,
  ButtonBase,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import type { Shot } from '../screens';

/** Tall phone screens get a fixed height; wide crops fill the width. */
function isTall(shot: Shot) {
  return shot.height / shot.width > 1.2;
}

interface ScreenshotsProps {
  shots: Shot[];
  /**
   * `scroll` lays phone screens out in a swipeable row instead of wrapping.
   * `fit` shows every shot side by side, scaled to share the full width, so none is cut off.
   */
  layout?: 'wrap' | 'scroll' | 'fit';
}

export function Screenshots({ shots, layout = 'wrap' }: ScreenshotsProps) {
  const [open, setOpen] = useState<Shot | null>(null);
  const scroll = layout === 'scroll';

  if (layout === 'fit') {
    return (
      <>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: `repeat(${shots.length}, minmax(0, 1fr))`,
            gap: { xs: 1, sm: 1.5 },
            alignItems: 'start',
          }}
        >
          {shots.map((shot) => (
            <Thumb key={shot.src} shot={shot} scroll={false} fit onOpen={() => setOpen(shot)} />
          ))}
        </Box>
        <Lightbox shot={open} onClose={() => setOpen(null)} />
      </>
    );
  }

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          gap: 1.5,
          alignItems: 'flex-start',
          ...(scroll
            ? {
                flexWrap: 'nowrap',
                overflowX: 'auto',
                scrollSnapType: 'x mandatory',
                pb: 1,
                // Let the row run to the card edge on phones so it reads as swipeable.
                mx: { xs: -2, sm: 0 },
                px: { xs: 2, sm: 0 },
                scrollPaddingInline: { xs: 16, sm: 0 },
              }
            : { flexWrap: 'wrap' }),
        }}
      >
        {shots.map((shot) => (
          <Thumb key={shot.src} shot={shot} scroll={scroll} onOpen={() => setOpen(shot)} />
        ))}
      </Box>
      <Lightbox shot={open} onClose={() => setOpen(null)} />
    </>
  );
}

function Thumb({
  shot,
  scroll,
  fit = false,
  onOpen,
}: {
  shot: Shot;
  scroll: boolean;
  fit?: boolean;
  onOpen: () => void;
}) {
  // In a `fit` grid every shot fills its column, so treat it like a wide crop.
  const tall = !fit && isTall(shot);
  return (
    <Box
      component="figure"
      sx={{
        m: 0,
        flex: fit ? undefined : tall ? '0 0 auto' : '1 1 240px',
        minWidth: 0,
        maxWidth: '100%',
        scrollSnapAlign: 'start',
      }}
    >
      <ButtonBase
        onClick={onOpen}
        aria-label={`Enlarge screenshot: ${shot.alt}`}
        sx={(t) => ({
          position: 'relative',
          display: 'block',
          width: tall ? 'auto' : '100%',
          borderRadius: 2,
          overflow: 'hidden',
          bgcolor: '#fff',
          border: `1px solid ${t.palette.divider}`,
          ...t.applyStyles('dark', { borderColor: 'rgba(255,255,255,0.12)' }),
          '&:focus-visible': { outline: `3px solid ${t.palette.primary.main}`, outlineOffset: 2 },
        })}
      >
        <Box
          component="img"
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading="lazy"
          decoding="async"
          sx={{
            display: 'block',
            maxWidth: '100%',
            ...(tall
              ? { height: scroll ? { xs: 300, sm: 320 } : { xs: 280, sm: 320 }, width: 'auto' }
              : { width: '100%', height: 'auto' }),
          }}
        />
      </ButtonBase>
      {/* The zoom hint sits under the image: an overlay badge covered buttons in the shots. */}
      <Typography
        component="figcaption"
        variant="caption"
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          mt: 0.75,
          color: 'text.secondary',
        }}
      >
        <ZoomInIcon aria-hidden sx={{ fontSize: '1rem', opacity: 0.8 }} />
        {shot.caption ?? 'Tap to enlarge'}
      </Typography>
    </Box>
  );
}

function Lightbox({ shot, onClose }: { shot: Shot | null; onClose: () => void }) {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <Dialog open={shot !== null} onClose={onClose} fullScreen={fullScreen} maxWidth="md">
      {shot ? (
        <>
          <Stack
            direction="row"
            sx={{ alignItems: 'center', justifyContent: 'space-between', px: 2, pt: 1.5, gap: 1 }}
          >
            <Typography variant="subtitle1" component="h2">
              {shot.caption ?? 'Screenshot'}
            </Typography>
            <IconButton onClick={onClose} aria-label="Close screenshot" edge="end">
              <CloseIcon />
            </IconButton>
          </Stack>
          <DialogContent
            sx={{ display: 'grid', placeItems: 'center', p: { xs: 1.5, sm: 2.5 }, pt: 1 }}
          >
            <Box
              component="img"
              src={shot.src}
              alt={shot.alt}
              sx={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: { xs: 'calc(100dvh - 96px)', sm: '80vh' },
                width: 'auto',
                height: 'auto',
                borderRadius: 2,
                bgcolor: '#fff',
              }}
            />
          </DialogContent>
        </>
      ) : null}
    </Dialog>
  );
}
