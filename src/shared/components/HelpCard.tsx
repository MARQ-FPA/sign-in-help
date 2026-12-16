import PhoneIcon from '@mui/icons-material/Phone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import { Alert, Button, Typography } from '@mui/material';
import { HELP_DESK_PHONE } from '../../config';
import { InfoCard } from './GuideLayout';
import { Ui } from './Text';

/** `denyTip` is off where the page already lists unexpected approvals as a problem. */
export function HelpCard({ denyTip = true }: { denyTip?: boolean }) {
  const tel = HELP_DESK_PHONE.replace(/[^\d+]/g, '');
  return (
    <InfoCard title="Having trouble signing in?" icon={<SupportAgentIcon />}>
      {HELP_DESK_PHONE ? (
        <>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Call the IT Help Desk.
          </Typography>
          <Button
            component="a"
            href={`tel:${tel}`}
            variant="contained"
            startIcon={<PhoneIcon />}
            sx={{ width: { xs: '100%', sm: 'auto' }, justifySelf: 'start' }}
          >
            {HELP_DESK_PHONE}
          </Button>
        </>
      ) : (
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Contact the IT Help Desk.
        </Typography>
      )}
      {denyTip ? (
        <Alert severity="warning">
          Got an approval request you did not start? Tap <Ui>Deny</Ui> (or ignore it) and report it
          to the IT Help Desk. Only approve sign-ins you started yourself.
        </Alert>
      ) : null}
    </InfoCard>
  );
}
