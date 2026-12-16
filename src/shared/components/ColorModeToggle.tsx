import { useState, type MouseEvent, type ReactElement } from 'react';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import SystemModeIcon from '@mui/icons-material/SettingsBrightness';
import { IconButton, ListItemIcon, ListItemText, Menu, MenuItem, Tooltip } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import type { ColorMode } from '../../theme';

const OPTIONS: { value: ColorMode; label: string; icon: ReactElement }[] = [
  { value: 'light', label: 'Light', icon: <LightModeIcon fontSize="small" /> },
  { value: 'dark', label: 'Dark', icon: <DarkModeIcon fontSize="small" /> },
  { value: 'system', label: 'System', icon: <SystemModeIcon fontSize="small" /> },
];

/**
 * Light / Dark / System menu, as `ColorModeToggle` in @marq-fpa/ui. A menu rather
 * than a flip so "follow my device" stays reachable.
 */
export function ColorModeToggle() {
  const { mode, setMode, systemMode } = useColorScheme();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const open = Boolean(anchorEl);

  // Undefined until MUI resolves the scheme; rendering early flashes the wrong icon.
  if (!mode) return null;

  const resolved = mode === 'system' ? (systemMode ?? 'light') : mode;
  const active = OPTIONS.find((option) => option.value === mode) ?? OPTIONS[2]!;

  const handleOpen = (event: MouseEvent<HTMLElement>) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <Tooltip title={`Theme: ${active.label}`}>
        <IconButton
          color="inherit"
          aria-label={`Theme: ${active.label}`}
          aria-haspopup="true"
          aria-expanded={open}
          onClick={handleOpen}
        >
          {resolved === 'dark' ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {OPTIONS.map((option) => (
          <MenuItem
            key={option.value}
            role="menuitemradio"
            aria-checked={option.value === mode}
            selected={option.value === mode}
            onClick={() => {
              setMode(option.value);
              handleClose();
            }}
          >
            <ListItemIcon>{option.icon}</ListItemIcon>
            <ListItemText>{option.label}</ListItemText>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
