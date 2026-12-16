import AppleIcon from '@mui/icons-material/Apple';
import ShopIcon from '@mui/icons-material/Shop';
import { Button } from '@mui/material';
import { STORE_LINKS } from '../../config';
import type { Device } from '../device';

const APP_NAME = { authenticator: 'Microsoft Authenticator', workday: 'Workday' } as const;

interface StoreButtonProps {
  app: keyof typeof STORE_LINKS;
  device: Device;
}

/** Opens the app's own store page, so nobody has to search and pick the right one. */
export function StoreButton({ app, device }: StoreButtonProps) {
  const iphone = device === 'iphone';
  const store = iphone ? 'the App Store' : 'Google Play';
  return (
    <Button
      component="a"
      href={STORE_LINKS[app][device]}
      target="_blank"
      rel="noopener noreferrer"
      variant="contained"
      startIcon={iphone ? <AppleIcon /> : <ShopIcon />}
      aria-label={`Get ${APP_NAME[app]} on ${store}`}
      sx={{ width: { xs: '100%', sm: 'auto' }, justifySelf: 'start' }}
    >
      {`Get ${APP_NAME[app]}`}
    </Button>
  );
}
