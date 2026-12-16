import ChecklistIcon from '@mui/icons-material/Checklist';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutlined';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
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
import { MICROSOFT_REFERENCES, MY_SIGN_INS_URL } from '../../config';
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
    title: 'No setup prompt',
    body: (
      <>
        Your account may already have MFA registered. If you are required to register but do not see
        the prompt, contact the IT Help Desk. Do not create a personal Microsoft account.
      </>
    ),
  },
  {
    title: 'The QR code will not scan',
    body: (
      <>
        In the browser, select <Ui>Can&apos;t scan image</Ui> (if shown), then enter the code and
        URL it gives you in Authenticator by hand. Never share your QR code or setup secret.
      </>
    ),
  },
  {
    title: 'No approval notification',
    body: (
      <>
        Check that notifications are on and your phone has internet, then open Authenticator
        directly. Make sure the right work account is listed.
      </>
    ),
  },
  {
    title: 'An approval request you did not expect',
    body: (
      <>
        Tap <Ui>Deny</Ui> or ignore the request, and report it to the IT Help Desk. Do not approve
        sign-ins that you did not start.
      </>
    ),
  },
];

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
        title="Set up Microsoft Authenticator"
        lead={
          <>
            When you sign in to a company website with your work Microsoft account, Microsoft shows{' '}
            <Screen>Keep your account secure</Screen> when MFA setup is required. These steps
            connect Microsoft Authenticator on your phone.
          </>
        }
      >
        <DevicePicker device={device} detected={detected} onChange={onDeviceChange} />
        <ProgressSummary progress={progress} />
      </GuideIntro>

      <InfoCard title="Before you begin" icon={<ChecklistIcon />}>
        <Bullets>
          <li>
            Have your phone <Ui>and a separate computer</Ui>. You start by signing in to the company
            website on the computer.
          </li>
          <li>Know your work Microsoft account email address and password.</li>
          <li>Make sure your phone has internet access and can receive notifications.</li>
        </Bullets>
      </InfoCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[0])}
        number={1}
        title="Install the app on your phone"
        tag={phone}
      >
        <Steps>
          <li>Open the {iphone ? 'App Store' : 'Google Play Store'}.</li>
          <li>
            Search for <Screen>Microsoft Authenticator</Screen>.
          </li>
          <li>Choose the app published by Microsoft Corporation.</li>
          <li>
            {iphone ? (
              <>
                Tap <Ui>Get</Ui> (or the download icon), then <Ui>Open</Ui>.
              </>
            ) : (
              <>
                Tap <Ui>Install</Ui>, then <Ui>Open</Ui>.
              </>
            )}
          </li>
        </Steps>
        <StoreButton app="authenticator" device={device} />
        <Alert severity="info" icon={<NotificationsActiveIcon />}>
          Allow notifications when asked, and allow camera access when you scan the setup QR code.
          The app may ask you to set a screen lock on your phone before you continue.
        </Alert>
      </StepCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[1])}
        number={2}
        title="Start sign-in on your computer"
        tag="Computer"
      >
        <Steps>
          <li>
            On your computer, open the company website you are trying to use and sign in with your
            company Microsoft email address and password.
          </li>
          <li>
            When Microsoft shows <Screen>Keep your account secure</Screen>, select <Ui>Next</Ui> and
            follow the prompts for Microsoft Authenticator. If asked, choose <Ui>Next</Ui> on the
            app installation screen after installing the app.
          </li>
          <li>
            Leave the browser open on <Screen>Set up your account</Screen>. Select <Ui>Next</Ui> to
            show the QR code, and keep it on screen while you open Authenticator on your phone.
          </li>
        </Steps>
        <Alert severity="warning" icon={<QrCode2Icon />}>
          Do not scan the QR code with your regular Camera app. Scan it from inside Authenticator
          (next step).
        </Alert>
      </StepCard>

      <StepCard
        {...progress.stepProps(STEP_IDS[2])}
        number={3}
        title={`Link your account on your ${phone}`}
        tag="Phone"
      >
        {iphone ? (
          <Steps>
            <li>
              Open Microsoft Authenticator. If you see a welcome screen, follow the prompts and
              choose <Ui>Add account</Ui>. If you already use the app, tap the <Ui>+</Ui> button.
            </li>
            <li>
              Tap <Ui>Work or school account</Ui>, then <Ui>Scan QR code</Ui>.
            </li>
            <li>
              Point your iPhone camera at the QR code on your computer. When your work account
              appears in the app, go back to the computer and select <Ui>Next</Ui>.
            </li>
            <li>
              When a test notification appears, enter or select the matching number shown on your
              computer, then tap <Ui>Approve</Ui>. Use Face ID, Touch ID, or your passcode if asked.
            </li>
          </Steps>
        ) : (
          <Steps>
            <li>
              Open Microsoft Authenticator. Complete the welcome prompts, or tap <Ui>+</Ui> if an
              account is already listed.
            </li>
            <li>
              Select <Ui>Work or school account</Ui>, then <Ui>Scan QR code</Ui>.
            </li>
            <li>
              Allow camera access and scan the QR code on your computer. Once the account appears in
              the app, select <Ui>Next</Ui> on your computer.
            </li>
            <li>
              Enter or select the number shown on your computer when asked, then tap{' '}
              <Ui>Approve</Ui>. Unlock your phone or the app if asked.
            </li>
          </Steps>
        )}
        <Box>
          <Typography variant="subtitle2" component="p" sx={{ mb: 1, color: 'text.secondary' }}>
            What the screens look like
          </Typography>
          <Screenshots
            layout="scroll"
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

      <StepCard {...progress.stepProps(STEP_IDS[3])} number={4} title="Confirm setup is complete">
        <Bullets>
          <li>
            On the computer, finish the test approval and select <Ui>Next</Ui> or <Ui>Done</Ui> as
            prompted. The company site should then finish signing you in.
          </li>
          <li>
            For a final test, sign out and sign in again when convenient. Only approve a prompt that
            you started yourself.
          </li>
          <li>
            You can review your sign-in methods later at{' '}
            <Link href={MY_SIGN_INS_URL} target="_blank" rel="noopener noreferrer">
              mysignins.microsoft.com
            </Link>
            . You do not need to start setup there.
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
