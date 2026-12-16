import { useId, type ReactNode } from 'react';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import type { StepProgress } from '../useStepProgress';

/** The card at the top of a guide: what it is for, the phone picker, progress. */
export function GuideIntro({
  title,
  lead,
  children,
}: {
  title: string;
  lead: ReactNode;
  children: ReactNode;
}) {
  return (
    <Card component="header">
      <CardContent sx={{ display: 'grid', gap: 2.25 }}>
        <Box>
          <Typography variant="h2" component="h2">
            {title}
          </Typography>
          <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary' }}>
            {lead}
          </Typography>
        </Box>
        {children}
      </CardContent>
    </Card>
  );
}

export function ProgressSummary({ progress }: { progress: StepProgress }) {
  const { count, total, reset } = progress;
  const complete = count === total;
  return (
    <Box>
      <Stack
        direction="row"
        sx={{ alignItems: 'center', justifyContent: 'space-between', minHeight: 36, gap: 1 }}
      >
        <Typography variant="subtitle2" component="p" aria-live="polite">
          {complete ? 'All steps done' : `${count} of ${total} steps done`}
        </Typography>
        {count > 0 ? (
          <Button size="small" onClick={reset} startIcon={<RestartAltIcon />} color="secondary">
            Start over
          </Button>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            Tick off steps as you go
          </Typography>
        )}
      </Stack>
      <LinearProgress
        variant="determinate"
        value={(count / total) * 100}
        color={complete ? 'success' : 'primary'}
        aria-label="Guide progress"
        sx={(t) => ({
          mt: 0.75,
          height: 8,
          borderRadius: 999,
          bgcolor: alpha(t.palette.secondary.main, 0.1),
          ...t.applyStyles('dark', { bgcolor: 'rgba(255,255,255,0.1)' }),
          '& .MuiLinearProgress-bar': { borderRadius: 999 },
        })}
      />
    </Box>
  );
}

/** "Part 1 · Install the apps and log in" between groups of steps. */
export function PartHeading({
  part,
  title,
  tag,
  children,
}: {
  part: number;
  title: string;
  tag?: string;
  children?: ReactNode;
}) {
  return (
    <Box component="header" sx={{ px: { xs: 0.5, sm: 1 }, pt: 2 }}>
      <Typography variant="overline" component="p" sx={{ color: 'primary.main' }}>
        Part {part}
      </Typography>
      <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        {tag ? <Chip label={tag} size="small" sx={{ fontWeight: 600 }} /> : null}
      </Stack>
      {children ? (
        <Typography variant="body1" sx={{ mt: 0.75, color: 'text.secondary' }}>
          {children}
        </Typography>
      ) : null}
    </Box>
  );
}

/** A plain card for the reference material after the steps. */
export function InfoCard({
  title,
  icon,
  children,
  tone = 'default',
}: {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  tone?: 'default' | 'success';
}) {
  const titleId = useId();
  return (
    <Card
      component="section"
      aria-labelledby={titleId}
      sx={(t) =>
        tone === 'success'
          ? {
              bgcolor: alpha(t.palette.success.main, 0.08),
              boxShadow: 'none',
              ...t.applyStyles('dark', { bgcolor: alpha(t.palette.success.main, 0.14) }),
            }
          : {}
      }
    >
      <CardContent sx={{ display: 'grid', gap: 1.5 }}>
        <Stack direction="row" sx={{ alignItems: 'center', gap: 1.25 }}>
          {icon ? (
            <Box
              sx={{ display: 'flex', color: tone === 'success' ? 'success.main' : 'primary.main' }}
            >
              {icon}
            </Box>
          ) : null}
          <Typography variant="h4" component="h2" id={titleId}>
            {title}
          </Typography>
        </Stack>
        {children}
      </CardContent>
    </Card>
  );
}

export function AllSetCard({ children }: { children: ReactNode }) {
  return (
    <InfoCard title="You're all set!" icon={<TaskAltIcon />} tone="success">
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        {children}
      </Typography>
    </InfoCard>
  );
}
