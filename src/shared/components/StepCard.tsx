import type { ReactNode } from 'react';
import CheckIcon from '@mui/icons-material/Check';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { Box, Button, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';

interface StepCardProps {
  id: string;
  number: number;
  title: string;
  /** Short context chip beside the title, e.g. "Do this first". */
  tag?: string;
  done: boolean;
  /** The first step not yet done, once the reader has started ticking. */
  isNext: boolean;
  onToggle: () => void;
  children: ReactNode;
}

/** Indent that lines body text up with the title, past the number badge. */
const BODY_INDENT = { xs: 0, sm: 6.5 };

export function StepCard({
  id,
  number,
  title,
  tag,
  done,
  isNext,
  onToggle,
  children,
}: StepCardProps) {
  const titleId = `step-${id}-title`;
  return (
    <Card
      component="section"
      id={`step-${id}`}
      aria-labelledby={titleId}
      sx={(t) => ({
        // Clears the sticky top bar plus the slim progress bar pinned under it.
        scrollMarginTop: 118,
        overflow: 'visible',
        transition: t.transitions.create(['box-shadow', 'transform', 'opacity']),
        ...(isNext && {
          boxShadow: `0 0 0 2px ${alpha(t.palette.primary.main, 0.55)}, ${t.shadows[3]}`,
        }),
      })}
    >
      <CardContent>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'flex-start' }}>
          <Box
            aria-hidden
            sx={(t) => ({
              flexShrink: 0,
              width: 40,
              height: 40,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
              fontSize: '1.05rem',
              color: t.palette.common.white,
              bgcolor: done ? t.palette.success.main : t.palette.primary.main,
              ...t.applyStyles('dark', {
                bgcolor: done ? t.palette.success.dark : t.palette.primary.dark,
              }),
              transition: t.transitions.create('background-color'),
            })}
          >
            {done ? <CheckIcon fontSize="small" /> : number}
          </Box>
          <Box sx={{ minWidth: 0, flex: 1, pt: 0.75 }}>
            <Typography
              variant="overline"
              component="p"
              sx={{ color: 'text.secondary', lineHeight: 1 }}
            >
              Step {number}
              {done ? ' · Done' : ''}
            </Typography>
            <Stack
              direction="row"
              sx={{ alignItems: 'center', flexWrap: 'wrap', columnGap: 1, rowGap: 0.5, mt: 0.5 }}
            >
              <Typography variant="h5" component="h3" id={titleId}>
                {title}
              </Typography>
              {tag ? (
                <Chip
                  label={tag}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ fontWeight: 600, height: 24 }}
                />
              ) : null}
            </Stack>
          </Box>
        </Stack>

        {/* A finished step folds up to its title so the next step moves up. */}
        {/* Folding is instant on purpose: an animated fold shifts the page while it
            scrolls to the next step, which leaves the reader in the wrong place. */}
        {done ? null : (
          <Box sx={{ mt: 2, pl: BODY_INDENT, display: 'grid', gap: 2 }}>{children}</Box>
        )}

        <Box
          sx={{
            mt: done ? 1.5 : 2.5,
            pl: BODY_INDENT,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: 1.5,
          }}
        >
          <Button
            onClick={onToggle}
            aria-pressed={done}
            variant={done ? 'text' : 'outlined'}
            color={done ? 'success' : 'secondary'}
            startIcon={done ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
            sx={{ width: { xs: done ? 'auto' : '100%', sm: 'auto' } }}
          >
            {done ? `Step ${number} done` : `Mark step ${number} done`}
          </Button>
          {done ? (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Tap to open this step again
            </Typography>
          ) : null}
        </Box>
      </CardContent>
    </Card>
  );
}
