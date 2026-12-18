import KeyIcon from '@mui/icons-material/Key';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import { Alert, Box, Link, Stack, Typography } from '@mui/material';
import { ACCOUNT_NAME, ORGANIZATION_ID } from '../../config';
import type { Device } from '../../shared/device';
import { screens } from '../../shared/screens';
import { useStepProgress } from '../../shared/useStepProgress';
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
        title="Authenticator and Workday Guide"
        lead={`This guide is for people who only have a cell phone. It shows you how to get the Workday app working on your phone for the first time. You will sign in with your new ${ACCOUNT_NAME} username and password. Do the steps in order.`}
      >
        <DevicePicker device={device} detected={detected} onChange={onDeviceChange} />
        <Box sx={{ display: 'grid', gap: 1.25 }}>
          <Typography variant="subtitle2" component="p" sx={{ color: 'text.secondary' }}>
            Have these ready
          </Typography>
          <OrgIdField dense />
          <Stack direction="row" sx={{ gap: 1.5, alignItems: 'center', px: 0.5 }}>
            <KeyIcon sx={{ color: 'text.secondary', fontSize: '1.5rem' }} />
            <Typography
              variant="body1"
              sx={{ color: 'text.primary', fontSize: '1.1rem', fontWeight: 500 }}
            >
              Your new <Ui>{ACCOUNT_NAME}</Ui> username and password
            </Typography>
          </Stack>
        </Box>
        <ProgressSummary progress={progress} />
      </GuideIntro>

      <PartHeading part={1} title="Put the apps on your phone and sign in" />

      <StepCard
        {...progress.stepProps(STEP_IDS[0])}
        number={1}
        title="Install Microsoft Authenticator"
        tag="Do this first"
      >
        <P>Workday needs this app to let you sign in. Install it before Workday.</P>
        <Alert severity="info">
          Already have Microsoft Authenticator on your phone? Open it once and make sure
          notifications are allowed, then{' '}
          <Link
            component="button"
            type="button"
            onClick={() => progress.skipTo(STEP_IDS[1])}
            sx={{ fontWeight: 650, verticalAlign: 'baseline' }}
          >
            skip to step 2
          </Link>
          .
        </Alert>
        <Steps>
          <li>
            Tap the red <Ui>Get Microsoft Authenticator</Ui> button below. The {store} opens.
          </li>
          <li>
            {iphone ? (
              <>
                Tap <Ui>Get</Ui>. If asked, confirm with Face ID, Touch ID, or your Apple ID
                password.
              </>
            ) : (
              <>
                Tap <Ui>Install</Ui>.
              </>
            )}
          </li>
          <li>
            Wait for it to finish, then tap <Ui>Open</Ui>.
          </li>
          <li>
            Tap <Ui>Accept</Ui>, then tap <Ui>Continue</Ui>.
          </li>
          <li>
            When the app asks to send you notifications, tap <Ui>Allow</Ui>.{' '}
            <strong>
              You must allow notifications, or you will not be able to sign in to Workday.
            </strong>
          </li>
          <li>
            If the app asks you to add an account or sign in, tap <Ui>Skip</Ui>. Workday adds your
            account later.
          </li>
        </Steps>
        <StoreButton app="authenticator" device={device} />
        <Screenshots
          shots={[iphone ? screens.authenticatorAppStore : screens.authenticatorGooglePlay]}
        />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[1])} number={2} title="Install Workday">
        <Alert severity="info">
          Already have Workday on your phone?{' '}
          <Link
            component="button"
            type="button"
            onClick={() => progress.skipTo(STEP_IDS[3])}
            sx={{ fontWeight: 650, verticalAlign: 'baseline' }}
          >
            Skip to step 4
          </Link>{' '}
          and sign in with your new {ACCOUNT_NAME} username and password.
        </Alert>
        <Steps>
          <li>
            Tap the red <Ui>Get Workday</Ui> button below. The {store} opens.
          </li>
          <li>
            {iphone ? (
              <>
                Tap <Ui>Get</Ui>. If asked, confirm with Face ID, Touch ID, or your Apple ID
                password.
              </>
            ) : (
              <>
                Tap <Ui>Install</Ui>.
              </>
            )}
          </li>
          <li>
            Wait for it to finish, then tap <Ui>Open</Ui>.
          </li>
        </Steps>
        <StoreButton app="workday" device={device} />
        <Screenshots shots={[iphone ? screens.workdayAppStore : screens.workdayGooglePlay]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[2])} number={3} title="Enter the Organization ID">
        <Steps>
          <li>
            On the <Screen>Welcome</Screen> screen, tap <Ui>Log In</Ui> at the bottom.
          </li>
          <li>
            In the Organization ID box, type <Ui>{ORGANIZATION_ID}</Ui>. Or tap <Ui>Copy</Ui> below,
            then press and hold the box and tap <Ui>Paste</Ui>.
          </li>
          <li>
            Tap <Ui>Go</Ui>.
          </li>
        </Steps>
        <OrgIdField />
        <Screenshots shots={[screens.workdayWelcome, screens.workdayOrgId]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[3])} number={4} title="Sign in">
        <Steps>
          <li>
            You are still in the Workday app. A Microsoft <Screen>Sign in</Screen> screen appears.
          </li>
          <li>
            Type your new <Ui>{ACCOUNT_NAME}</Ui> username, then tap <Ui>Next</Ui>.
          </li>
          <li>
            Type your password yourself, then tap <Ui>Sign in</Ui>. Do not use a password your phone
            fills in for you. It may be the wrong one.
          </li>
        </Steps>
        <Screenshots shots={[screens.microsoftSignIn, screens.microsoftPassword]} />
        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
          Workday now asks you to set up Microsoft Authenticator. Keep going with Part 2.
        </Typography>
      </StepCard>

      <PartHeading part={2} title="Connect Authenticator to Workday" tag="First time only">
        After you sign in, Workday shows these screens. You only do this once.
      </PartHeading>

      <StepCard {...progress.stepProps(STEP_IDS[4])} number={5} title="Start setup">
        <Steps>
          <li>
            On the <Screen>More information required</Screen> screen, tap <Ui>Next</Ui>.
          </li>
          <li>
            On the <Screen>Start by getting the app</Screen> screen, tap <Ui>Next</Ui>. You already
            have the app.
          </li>
        </Steps>
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[5])} number={6} title="Pair your account">
        <Steps>
          <li>
            On the <Screen>Set up your account in the app</Screen> screen, tap the blue link{' '}
            <Ui>Pair your account to the app</Ui>.
          </li>
          <li>
            If your phone asks to open Authenticator, tap <Ui>Open</Ui>. Authenticator adds your
            account by itself. You do not need to type anything.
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
            )}
          </li>
          <li>
            Tap <Ui>Next</Ui>.
          </li>
        </Steps>
        <Screenshots shots={[screens.authenticatorPairLink]} />
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[6])} number={7} title="Approve your first sign-in">
        <Steps>
          <li>
            Workday shows a <Screen>Let&apos;s try it out</Screen> screen with a 2-digit number.
            Remember the number.
          </li>
          <li>A notification from Authenticator appears at the top of your screen. Tap it.</li>
          <li>
            Type the 2-digit number, then tap <Ui>Approve</Ui>.
          </li>
          <li>If asked, confirm with {confirmWith}.</li>
          <li>
            Go back to Workday. When you see <Screen>Notification approved</Screen>, tap{' '}
            <Ui>Next</Ui>, then tap <Ui>Done</Ui>.
          </li>
        </Steps>
        <Screenshots shots={[screens.authenticatorApprove]} />
      </StepCard>

      <AllSetCard>Workday opens. You are done. You only do Part 2 once.</AllSetCard>

      <InfoCard title="Signing in from now on" icon={<VerifiedUserIcon />}>
        <P>Sometimes Workday asks you to approve your sign-in. When it does:</P>
        <Steps>
          <li>Look at the number on the Workday screen.</li>
          <li>Tap the Authenticator notification.</li>
          <li>
            Type the number, then tap <Ui>Approve</Ui>.
          </li>
        </Steps>
        <Typography variant="subtitle1" component="h3" sx={{ mt: 0.5 }}>
          The number is not working?
        </Typography>
        <Steps>
          <li>
            In Workday, tap <Ui>Sign in another way</Ui>.
          </li>
          <li>
            Tap <Ui>Use a verification code</Ui>.
          </li>
          <li>Open Authenticator and tap your {ACCOUNT_NAME} account.</li>
          <li>Type the 6-digit code it shows into Workday.</li>
        </Steps>
      </InfoCard>

      <HelpCard />
    </Stack>
  );
}
