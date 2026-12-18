import type { ReactNode } from 'react';
import AndroidIcon from '@mui/icons-material/Android';
import AppleIcon from '@mui/icons-material/Apple';
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material';
import { alpha, type Theme } from '@mui/material/styles';
import type { Device } from '../device';

/** Segmented-control look for MUI's ToggleButtonGroup (the theme leaves it stock). */
const segmented = (t: Theme) => ({
  gap: 0.75,
  p: 0.5,
  borderRadius: '18px',
  bgcolor: alpha(t.palette.secondary.main, 0.06),
  ...t.applyStyles('dark', { bgcolor: 'rgba(255,255,255,0.06)' }),
  '& .MuiToggleButtonGroup-grouped': {
    border: 0,
    m: 0,
    borderRadius: '14px !important',
    textTransform: 'none',
    color: t.palette.text.secondary,
    '&.Mui-selected, &.Mui-selected:hover': {
      color: t.palette.text.primary,
      bgcolor: t.palette.background.paper,
      boxShadow: `inset 0 0 0 2px ${alpha(t.palette.primary.main, 0.5)}, ${t.shadows[2]}`,
      ...t.applyStyles('dark', {
        bgcolor: 'rgba(255,255,255,0.14)',
        boxShadow: `inset 0 0 0 2px ${alpha(t.palette.primary.main, 0.7)}`,
      }),
    },
  },
});

interface DevicePickerProps {
  device: Device;
  detected: boolean;
  onChange: (device: Device) => void;
}

export function DevicePicker({ device, detected, onChange }: DevicePickerProps) {
  return (
    <Box>
      <Typography
        id="device-picker-label"
        variant="subtitle1"
        component="p"
        sx={{ mb: 0.75, color: 'text.primary', fontWeight: 650 }}
      >
        What kind of phone do you have?
        {detected ? (
          <Box component="span" sx={{ fontWeight: 400, color: 'text.secondary' }}>
            {' '}
            (detected automatically)
          </Box>
        ) : null}
      </Typography>
      <ToggleButtonGroup
        exclusive
        fullWidth
        value={device}
        onChange={(_, next: Device | null) => next && onChange(next)}
        aria-labelledby="device-picker-label"
        sx={segmented}
      >
        <ToggleButton value="iphone" sx={{ gap: 1, minHeight: 48, fontWeight: 600 }}>
          <AppleIcon fontSize="small" /> iPhone
        </ToggleButton>
        <ToggleButton value="android" sx={{ gap: 1, minHeight: 48, fontWeight: 600 }}>
          <AndroidIcon fontSize="small" /> Android
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}

export interface GuideOption<T extends string> {
  value: T;
  title: string;
  subtitle: string;
  icon: ReactNode;
}

interface GuidePickerProps<T extends string> {
  value: T;
  options: GuideOption<T>[];
  onChange: (value: T) => void;
}

export function GuidePicker<T extends string>({ value, options, onChange }: GuidePickerProps<T>) {
  return (
    <ToggleButtonGroup
      exclusive
      fullWidth
      value={value}
      onChange={(_, next: T | null) => next && onChange(next)}
      aria-label="Choose a guide"
      sx={segmented}
    >
      {options.map((option) => (
        <ToggleButton
          key={option.value}
          value={option.value}
          sx={{
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            gap: 0.25,
            px: { xs: 1.5, sm: 2 },
            py: 1.25,
            minHeight: 72,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              fontWeight: 650,
              fontSize: '0.98rem',
              lineHeight: 1.25,
              '& svg': { color: 'primary.main' },
            }}
          >
            {option.icon}
            {option.title}
          </Box>
          <Box component="span" sx={{ fontSize: '0.8rem', fontWeight: 500, lineHeight: 1.3 }}>
            {option.subtitle}
          </Box>
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
