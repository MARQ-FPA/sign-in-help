import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { Alert, Button, Stack, Typography } from '@mui/material';
import { HELP_DESK_EMAIL, HELP_DESK_PHONE, helpDeskTel } from '../../config';
import { InfoCard } from './GuideLayout';
import { Ui } from './Text';

/** `denyTip` is off where the page already lists unexpected approvals as a problem. */
export function HelpCard({ denyTip = true }: { denyTip?: boolean }) {
  return (
    <InfoCard title="Having trouble signing in?" icon={<SupportAgentIcon />}>
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        First, wait a minute or two and try again. Still stuck? Contact the IT Help Desk.
      </Typography>
      {HELP_DESK_PHONE || HELP_DESK_EMAIL ? (
        <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 1.25 }}>
          {HELP_DESK_PHONE ? (
            <Button
              component="a"
              href={helpDeskTel()}
              variant="contained"
              startIcon={<PhoneIcon />}
              aria-label={`Call the IT Help Desk at ${HELP_DESK_PHONE}`}
            >
              Call {HELP_DESK_PHONE}
            </Button>
          ) : null}
          {HELP_DESK_EMAIL ? (
            <Button
              component="a"
              href={`mailto:${HELP_DESK_EMAIL}`}
              variant="outlined"
              startIcon={<EmailIcon />}
              aria-label={`Email the IT Help Desk at ${HELP_DESK_EMAIL}`}
              sx={{ overflowWrap: 'anywhere' }}
            >
              {HELP_DESK_EMAIL}
            </Button>
          ) : null}
        </Stack>
      ) : null}
      {denyTip ? (
        <Alert severity="warning">
          Got an approval request you did not start? Tap <Ui>Deny</Ui> (or ignore it) and report it
          to the IT Help Desk. Only approve sign-ins you started yourself.
        </Alert>
      ) : null}
    </InfoCard>
  );
}
