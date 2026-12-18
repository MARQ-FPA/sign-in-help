import LaptopIcon from '@mui/icons-material/Laptop';
import PhoneIcon from '@mui/icons-material/Phone';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import {
  AppBar,
  Box,
  Container,
  IconButton,
  Link,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import { HELP_DESK_EMAIL, HELP_DESK_PHONE, helpDeskTel } from './config';
import { MfaGuide } from './features/mfa/MfaGuide';
import { WorkdayGuide } from './features/workday/WorkdayGuide';
import { useDevice } from './shared/device';
import { useGuide, type GuideId } from './shared/useGuide';
import { TraustLogo } from './shared/components/TraustLogo';
import { ColorModeToggle } from './shared/components/ColorModeToggle';
import { GuidePicker, type GuideOption } from './shared/components/Pickers';
import { PROGRESS_SLOT_ID } from './shared/components/GuideLayout';

const GUIDE_OPTIONS: GuideOption<GuideId>[] = [
  {
    value: 'workday',
    title: 'Workday app',
    subtitle: 'If you only have a cell phone',
    icon: <SmartphoneIcon fontSize="small" />,
  },
  {
    value: 'mfa',
    title: 'Authenticator',
    subtitle: 'If you have a computer and a cell phone',
    icon: <LaptopIcon fontSize="small" />,
  },
];

export function App() {
  const { guide, setGuide } = useGuide();
  const { device, detected, setDevice } = useDevice();
  const guideProps = { device, detected, onDeviceChange: setDevice };

  return (
    <Box sx={{ minHeight: '100dvh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Stack
            direction="row"
            sx={{ alignItems: 'center', gap: { xs: 1.25, sm: 2 }, minWidth: 0 }}
          >
            <TraustLogo />
            <Typography
              variant="subtitle1"
              component="span"
              noWrap
              sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.secondary' }}
            >
              Sign-in Help
            </Typography>
          </Stack>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 0.5 }}>
            {/* Help one tap away from anywhere in a long guide: the bar is sticky. */}
            {HELP_DESK_PHONE ? (
              <Tooltip title={`Call the IT Help Desk: ${HELP_DESK_PHONE}`}>
                <IconButton
                  component="a"
                  href={helpDeskTel()}
                  color="inherit"
                  aria-label={`Call the IT Help Desk at ${HELP_DESK_PHONE}`}
                >
                  <PhoneIcon />
                </IconButton>
              </Tooltip>
            ) : null}
            <ColorModeToggle />
          </Stack>
        </Toolbar>
        {/* The guide puts a slim progress bar here once its own scrolls out of view. */}
        <Box id={PROGRESS_SLOT_ID} />
      </AppBar>

      <Box component="main" sx={{ flex: 1 }}>
        <Container
          maxWidth={false}
          sx={{ maxWidth: 760, px: { xs: 1.5, sm: 3 }, pt: { xs: 3, sm: 5 }, pb: 6 }}
        >
          <Box component="header" sx={{ px: { xs: 0.5, sm: 1 }, mb: 2.5 }}>
            <Typography variant="h1">Getting Signed In</Typography>
            <Typography variant="body1" sx={{ mt: 1, color: 'text.secondary', maxWidth: 560 }}>
              Step-by-step help for the Workday mobile app and Microsoft Authenticator. Pick a
              guide, then your phone. <strong>Keep this page open</strong> while you work. It
              remembers the steps you have marked done. A finished step folds up; to see it again,
              tap its <strong>Step done</strong> button.
            </Typography>
          </Box>

          <Box component="nav" aria-label="Guides" sx={{ mb: 2.5 }}>
            <GuidePicker value={guide} options={GUIDE_OPTIONS} onChange={setGuide} />
          </Box>

          {guide === 'workday' ? <WorkdayGuide {...guideProps} /> : <MfaGuide {...guideProps} />}
        </Container>
      </Box>

      <Box
        component="footer"
        sx={{ py: 3, px: 2, textAlign: 'center', borderTop: 1, borderColor: 'divider' }}
      >
        {HELP_DESK_PHONE || HELP_DESK_EMAIL ? (
          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.75 }}>
            IT Help Desk:{' '}
            {HELP_DESK_PHONE ? (
              <Link href={helpDeskTel()} sx={{ fontWeight: 600 }}>
                {HELP_DESK_PHONE}
              </Link>
            ) : null}
            {HELP_DESK_PHONE && HELP_DESK_EMAIL ? ' · ' : null}
            {HELP_DESK_EMAIL ? (
              <Link href={`mailto:${HELP_DESK_EMAIL}`} sx={{ fontWeight: 600 }}>
                {HELP_DESK_EMAIL}
              </Link>
            ) : null}
          </Typography>
        ) : null}
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          IT user guide · Workday mobile app and Microsoft Authenticator
        </Typography>
      </Box>
    </Box>
  );
}
