import KeyIcon from '@mui/icons-material/Key';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { Alert, Box, Link, Stack, Typography } from '@mui/material';
import { ACCOUNT_NAME, ORGANIZATION_ID } from '../../config';
import type { Device } from '../../shared/device';
import { screens } from '../../shared/screens';
import { scrollToStep, useStepProgress } from '../../shared/useStepProgress';
import {
  AllSetCard,
  GuideIntro,
  InfoCard,
  PartHeading,
  ProgressSummary,
} from '../../shared/components/GuideLayout';
import { HelpCard } from '../../shared/components/HelpCard';
import { OrgIdField } from '../../shared/components/OrgIdField';
import { DevicePicker } from '../../shared/components/Pickers';
import { Screenshots } from '../../shared/components/Screenshots';
import { StepCard } from '../../shared/components/StepCard';
import { StoreButton } from '../../shared/components/StoreButton';
import { P, Screen, Steps, Ui } from '../../shared/components/Text';

const STEP_IDS = [
  'workday-install-authenticator',
  'workday-install-workday',
  'workday-log-in',
  'workday-sign-in',
  'workday-start-setup',
  'workday-pair',
  'workday-approve',
] as const;

interface GuideProps {
  device: Device;
  detected: boolean;
  onDeviceChange: (device: Device) => void;
}

export function WorkdayGuide({ device, detected, onDeviceChange }: GuideProps) {
  const progress = useStepProgress('workday', STEP_IDS);
  const iphone = device === 'iphone';
  const store = iphone ? 'App Store' : 'Google Play Store';
  const confirmWith = iphone
    ? 'Face ID, Touch ID, or your passcode'
    : 'your fingerprint, face, or PIN';

  return (
    <Stack spacing={2.5}>
      <GuideIntro
        title="Workday mobile app"
        lead="Install Microsoft Authenticator and Workday on your phone, then sign in for the first time. Do the steps in order."
      >
        <DevicePicker device={device} detected={detected} onChange={onDeviceChange} />
        <Box sx={{ display: 'grid', gap: 1.25 }}>
          <Typography variant="subtitle2" component="p" sx={{ color: 'text.secondary' }}>
            Have these ready
          </Typography>
          <OrgIdField dense />
          <Stack direction="row" sx={{ gap: 1.25, alignItems: 'center', px: 0.5 }}>
            <KeyIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Your new <Ui>{ACCOUNT_NAME}</Ui> username and password
            </Typography>
          </Stack>
        </Box>
        <ProgressSummary progress={progress} />
      </GuideIntro>

      <PartHeading part={1} title="Install the apps and log in" />

      <StepCard
        {...progress.stepProps(STEP_IDS[0])}
        number={1}
        title="Install Microsoft Authenticator"
        tag="Do this first"
      >
        <P>You need this app to sign in to Workday, so install it before Workday.</P>
        <Steps>
          <li>
            Open the {store} and search for <Screen>Microsoft Authenticator</Screen>. Tap{' '}
            <Ui>{iphone ? 'Get' : 'Install'}</Ui>.
          </li>
          <li>
            Open the Authenticator app. Tap <Ui>Accept</Ui>, then <Ui>Continue</Ui>.
          </li>
          <li>
            If it asks you to add an account or sign in, tap <Ui>Skip</Ui>. Workday will add it
            later.
          </li>
        </Steps>
        <StoreButton app="authenticator" device={device} />
        <Alert severity="warning" icon={<NotificationsActiveIcon />}>
          When Authenticator asks to send you notifications, tap <Ui>Allow</Ui>. If you don&apos;t,
          you will not be able to sign in to Workday.
        </Alert>
        <Screenshots
          shots={[iphone ? screens.authenticatorAppStore : screens.authenticatorGooglePlay]}
        />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[1])} number={2} title="Install Workday">
        {iphone ? (
          <P>
            In the App Store, search for <Screen>Workday</Screen> and tap <Ui>Get</Ui>, then confirm
            with Face ID, Touch ID, or your Apple ID password. When it finishes, tap <Ui>Open</Ui>.
          </P>
        ) : (
          <P>
            In the Google Play Store, search for <Screen>Workday</Screen> and tap <Ui>Install</Ui>.
            When it finishes, tap <Ui>Open</Ui>.
          </P>
        )}
        <StoreButton app="workday" device={device} />
        <Alert severity="info">
          Already have Workday on your phone?{' '}
          <Link
            component="button"
            type="button"
            onClick={() => scrollToStep(STEP_IDS[3])}
            sx={{ fontWeight: 650, verticalAlign: 'baseline' }}
          >
            Skip to step 4
          </Link>{' '}
          and sign in with your new {ACCOUNT_NAME} username and password.
        </Alert>
        <Screenshots shots={[iphone ? screens.workdayAppStore : screens.workdayGooglePlay]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[2])} number={3} title="Log in to Workday">
        <Steps>
          <li>
            A <Screen>Welcome</Screen> screen appears. Tap <Ui>Log In</Ui>.
          </li>
          <li>
            When asked for the Organization ID, type <Ui>{ORGANIZATION_ID}</Ui> and tap <Ui>Go</Ui>.
          </li>
        </Steps>
        <OrgIdField />
        <Screenshots shots={[screens.workdayWelcome, screens.workdayOrgId]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[3])} number={4} title="Sign in">
        <P>
          Sign in with your new <Ui>{ACCOUNT_NAME}</Ui> username and password.
        </P>
        <Alert severity="info" icon={<KeyIcon />}>
          Your password may fill in automatically, but it might not be right. The first time you
          sign in, type your password in yourself.
        </Alert>
        <Screenshots shots={[screens.microsoftSignIn, screens.microsoftPassword]} />
        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
          Next, Workday will ask you to set up Microsoft Authenticator.
        </Typography>
      </StepCard>

      <PartHeading part={2} title="Set up Microsoft Authenticator" tag="First time only">
        After you sign in, Workday walks you through these screens.
      </PartHeading>

      <StepCard {...progress.stepProps(STEP_IDS[4])} number={5} title="Start setup">
        <Steps>
          <li>
            On <Screen>More information required</Screen>, tap <Ui>Next</Ui>.
          </li>
          <li>
            On <Screen>Start by getting the app</Screen>, tap <Ui>Next</Ui>. You already have it.
          </li>
        </Steps>
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[5])} number={6} title="Pair your account">
        <Steps>
          <li>
            On <Screen>Set up your account in the app</Screen>, tap the blue link{' '}
            <Ui>Pair your account to the app</Ui>. If asked, tap <Ui>Open</Ui>. Authenticator adds
            your account by itself.
          </li>
          <li>
            Go back to Workday:{' '}
            {iphone ? (
              <>
                tap <Ui>Workday</Ui> in the top-left corner of your screen.
              </>
            ) : (
              <>
                tap your phone&apos;s <Ui>Back</Ui> button.
              </>
            )}{' '}
            Then tap <Ui>Next</Ui>.
          </li>
        </Steps>
        <Screenshots shots={[screens.authenticatorPairLink]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[6])} number={7} title="Approve your first sign-in">
        <Steps>
          <li>
            On <Screen>Let&apos;s try it out</Screen>, Workday shows a 2-digit number. Remember it.
          </li>
          <li>
            A notification from Authenticator pops up. Tap it, type in the number, and tap{' '}
            <Ui>Approve</Ui>. Confirm with {confirmWith}.
          </li>
          <li>
            Go back to Workday. You will see <Screen>Notification approved</Screen>. Tap{' '}
            <Ui>Next</Ui>, then <Ui>Done</Ui>.
          </li>
        </Steps>
        <Screenshots shots={[screens.authenticatorApprove]} />
      </StepCard>

      <AllSetCard>Workday will open. You only do Part 2 once.</AllSetCard>

      <InfoCard title="Signing in from now on" icon={<VerifiedUserIcon />}>
        <P>
          Sometimes Workday will ask you to approve your sign-in. A number appears on the screen.
          Tap the Authenticator notification, type in the number, and tap <Ui>Approve</Ui>.
        </P>
        <Typography variant="subtitle1" component="h3" sx={{ mt: 0.5 }}>
          Having trouble with the 2-digit codes?
        </Typography>
        <Steps>
          <li>
            Tap <Ui>Sign in another way</Ui>, then <Ui>Use a verification code</Ui>.
          </li>
          <li>
            Open Authenticator, tap your {ACCOUNT_NAME} account, and type in the 6-digit code it
            shows.
          </li>
        </Steps>
      </InfoCard>

      <HelpCard />
    </Stack>
  );
}
