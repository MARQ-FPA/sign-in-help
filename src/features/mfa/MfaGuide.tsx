import ChecklistIcon from '@mui/icons-material/Checklist';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlined';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Link,
  Stack,
  Typography,
} from '@mui/material';
import { EXAMPLE_SITE, MICROSOFT_REFERENCES, MY_SIGN_INS_URL } from '../../config';
import { DEVICE_LABEL, type Device } from '../../shared/device';
import { screens } from '../../shared/screens';
import { useStepProgress } from '../../shared/useStepProgress';
import {
  AllSetCard,
  GuideIntro,
  InfoCard,
  ProgressSummary,
} from '../../shared/components/GuideLayout';
import { HelpCard } from '../../shared/components/HelpCard';
import { DevicePicker } from '../../shared/components/Pickers';
import { Screenshots } from '../../shared/components/Screenshots';
import { StepCard } from '../../shared/components/StepCard';
import { StoreButton } from '../../shared/components/StoreButton';
import { Bullets, P, Screen, Steps, Ui } from '../../shared/components/Text';

const STEP_IDS = ['mfa-install', 'mfa-computer', 'mfa-link', 'mfa-confirm'] as const;

const PROBLEMS = [
  {
    title: 'I never see "Keep your account secure"',
    body: (
      <>
        Your account may already be set up. If you were told to set it up and still do not see this
        screen, contact the IT Help Desk. Do not create a personal Microsoft account.
      </>
    ),
  },
  {
    title: 'The QR code will not scan',
    body: (
      <>
        On your computer, click <Ui>Can&apos;t scan image</Ui> (if you see it). Type the code and
        web address it shows into Authenticator on your phone. Never share your QR code or that code
        with anyone.
      </>
    ),
  },
  {
    title: 'My phone does not get a notification',
    body: (
      <>
        Make sure notifications are turned on for Authenticator and your phone is on Wi-Fi or mobile
        data. Then open Authenticator yourself and check that your work account is listed.
      </>
    ),
  },
  {
    title: 'I got a request I did not start',
    body: (
      <>
        Tap <Ui>Deny</Ui> (or ignore it) and tell the IT Help Desk. Only tap <Ui>Approve</Ui> when
        you just tried to sign in yourself.
      </>
    ),
  },
];

function ExampleSiteLink() {
  return (
    <Link href={EXAMPLE_SITE.href} target="_blank" rel="noopener noreferrer">
      {EXAMPLE_SITE.label}
    </Link>
  );
}

interface GuideProps {
  device: Device;
  detected: boolean;
  onDeviceChange: (device: Device) => void;
}

export function MfaGuide({ device, detected, onDeviceChange }: GuideProps) {
  const progress = useStepProgress('mfa', STEP_IDS);
  const iphone = device === 'iphone';
  const phone = DEVICE_LABEL[device];

  return (
    <Stack spacing={2.5}>
      <GuideIntro
        title="Microsoft Authenticator Guide"
        lead={
          <>
            This guide is for people who have a computer and a cell phone. It shows you how to put
            the Microsoft Authenticator app on your phone so you can sign in to company websites on
            your computer, such as {EXAMPLE_SITE.name} (<ExampleSiteLink />
            ). Use it when a company website shows a <Screen>Keep your account secure</Screen>{' '}
            screen. Do the steps in order.
          </>
        }
      >
        <DevicePicker device={device} detected={detected} onChange={onDeviceChange} />
        <ProgressSummary progress={progress} />
      </GuideIntro>

      <InfoCard title="Have these ready" icon={<ChecklistIcon />}>
        <Bullets>
          <li>
            You need your phone <Ui>and a computer</Ui>. You use both during setup.
          </li>
          <li>Know your work email address and password.</li>
          <li>Make sure your phone is on Wi-Fi or mobile data.</li>
        </Bullets>
      </InfoCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[0])}
        number={1}
        title="Install the app on your phone"
        tag={phone}
      >
        <Alert severity="info">
          Already have Microsoft Authenticator on your phone?{' '}
          <Link
            component="button"
            type="button"
            onClick={() => progress.skipTo(STEP_IDS[1])}
            sx={{ fontWeight: 650, verticalAlign: 'baseline' }}
          >
            Skip to step 2
          </Link>
          . In step 3, you will add your work account to it.
        </Alert>
        <Steps>
          <li>
            On your phone, tap the red <Ui>Get Microsoft Authenticator</Ui> button below.
          </li>
          <li>
            {iphone ? (
              <>
                Tap <Ui>Get</Ui> (or the download icon).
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
            If the app asks to send you notifications, tap <Ui>Allow</Ui>.
          </li>
          <li>If the app asks you to set a passcode or screen lock on your phone, set one.</li>
        </Steps>
        <StoreButton app="authenticator" device={device} />
      </StepCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[1])}
        number={2}
        title="Start sign-in on your computer"
        tag="Computer"
      >
        <Steps>
          <li>
            On your computer, open a company website, such as {EXAMPLE_SITE.name} (
            <ExampleSiteLink />
            ).
          </li>
          <li>Sign in with your work email address and password.</li>
          <li>
            When you see <Screen>Keep your account secure</Screen>, click <Ui>Next</Ui>.
          </li>
          <li>
            If it asks you to get the app, click <Ui>Next</Ui>. You already have the app.
          </li>
          <li>
            When you see <Screen>Set up your account</Screen>, click <Ui>Next</Ui>. A QR code (a
            black-and-white square) appears.
          </li>
          <li>Leave the QR code on your computer screen. Pick up your phone for the next step.</li>
        </Steps>
        <Alert severity="warning" icon={<QrCode2Icon />}>
          Do not scan the QR code with your phone&apos;s Camera app. You will scan it from inside
          Authenticator in the next step.
        </Alert>
      </StepCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[2])}
        number={3}
        title={`Link your account on your ${phone}`}
        tag="Phone"
      >
        <Steps>
          <li>
            Open <Ui>Microsoft Authenticator</Ui> on your phone.
          </li>
          <li>
            If you see a welcome screen, tap through it until you see <Ui>Add account</Ui>, then tap
            it. If the app already shows an account, tap the <Ui>+</Ui> button instead.
          </li>
          <li>
            Tap <Ui>Work or school account</Ui>.
          </li>
          <li>
            Tap <Ui>Scan QR code</Ui>. If the app asks to use your camera, tap <Ui>Allow</Ui>.
          </li>
          <li>
            Point your phone at the QR code on your computer screen. Hold it still until your work
            account appears in the app.
          </li>
          <li>
            On your computer, click <Ui>Next</Ui>.
          </li>
          <li>
            Your computer shows a number, and your phone shows a notification. Type the number on
            your phone, then tap <Ui>Approve</Ui>.
          </li>
          <li>
            If asked,{' '}
            {iphone ? 'confirm with Face ID, Touch ID, or your passcode.' : 'unlock your phone.'}
          </li>
        </Steps>
        <Box>
          <Typography variant="subtitle2" component="p" sx={{ mb: 1, color: 'text.secondary' }}>
            What the screens look like
          </Typography>
          <Screenshots
            layout="fit"
            shots={[screens.mfaChooseAccount, screens.mfaScanQr, screens.mfaApprove]}
          />
        </Box>
        <Alert severity="info">
          <strong>Camera will not open?</strong>{' '}
          {iphone ? (
            <>
              Go to <Ui>Settings › Apps › Authenticator › Camera</Ui> and allow access. The menu may
              vary by iOS version.
            </>
          ) : (
            <>
              Go to <Ui>Settings › Apps › Authenticator › Permissions › Camera</Ui> and allow
              access. Menu names vary by phone maker.
            </>
          )}
        </Alert>
      </StepCard>

      <StepCard {...progress.stepProps(STEP_IDS[3])} number={4} title="Finish on your computer">
        <Steps>
          <li>
            On your computer, click <Ui>Next</Ui>. If you see <Ui>Done</Ui>, click it.
          </li>
          <li>The website finishes signing you in.</li>
        </Steps>
        <Bullets>
          <li>
            From now on, when you sign in, your phone may ask you to approve. Only tap{' '}
            <Ui>Approve</Ui> when you just tried to sign in yourself.
          </li>
          <li>
            Optional: you can see your sign-in methods at{' '}
            <Link href={MY_SIGN_INS_URL} target="_blank" rel="noopener noreferrer">
              mysignins.microsoft.com
            </Link>
            . You do not need to go there to finish setup.
          </li>
        </Bullets>
      </StepCard>

      <AllSetCard>Microsoft Authenticator is connected to your work account.</AllSetCard>

      <InfoCard title="Common problems" icon={<HelpOutlineIcon />}>
        <Box>
          {PROBLEMS.map((problem) => (
            <Accordion
              key={problem.title}
              sx={(t) => ({
                bgcolor: 'action.hover',
                boxShadow: 'none',
                ...t.applyStyles('dark', { bgcolor: 'rgba(255,255,255,0.04)' }),
              })}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography variant="subtitle1" component="h3">
                  {problem.title}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <P>{problem.body}</P>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </InfoCard>

      <HelpCard denyTip={false} />

      <InfoCard title="Microsoft's own instructions" icon={<MenuBookIcon />}>
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: 1 }}>
          {MICROSOFT_REFERENCES.map((ref) => (
            <li key={ref.href}>
              <Link
                href={ref.href}
                target="_blank"
                rel="noopener noreferrer"
                sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, fontWeight: 600 }}
              >
                {ref.label}
                <OpenInNewIcon sx={{ fontSize: '1rem' }} />
              </Link>
            </li>
          ))}
        </Box>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Screens in this guide are recreated examples, not live screenshots. App controls and
          wording may differ by version.
        </Typography>
      </InfoCard>
    </Stack>
  );
}
