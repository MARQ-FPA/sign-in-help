// Screenshots exported from the source PDFs (visible, already-redacted images only).
// Width/height are the files' own sizes, so the page reserves the space before
// they load and nothing jumps on a slow connection.
import authenticatorAppStore from '../assets/screens/authenticator-app-store.webp';
import authenticatorGooglePlay from '../assets/screens/authenticator-google-play.webp';
import authenticatorPairLink from '../assets/screens/authenticator-pair-link.webp';
import authenticatorApprove from '../assets/screens/authenticator-approve.webp';
import workdayAppStore from '../assets/screens/workday-app-store.webp';
import workdayGooglePlay from '../assets/screens/workday-google-play.webp';
import workdayWelcome from '../assets/screens/workday-welcome.webp';
import workdayOrgId from '../assets/screens/workday-org-id.webp';
import microsoftSignIn from '../assets/screens/microsoft-sign-in.webp';
import microsoftPassword from '../assets/screens/microsoft-password.webp';
import mfaChooseAccount from '../assets/screens/mfa-choose-account.webp';
import mfaScanQr from '../assets/screens/mfa-scan-qr.webp';
import mfaApprove from '../assets/screens/mfa-approve.webp';

export interface Shot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export const screens = {
  authenticatorAppStore: {
    src: authenticatorAppStore,
    width: 367,
    height: 120,
    alt: 'Microsoft Authenticator by Microsoft Corporation in the App Store',
    caption: 'Look for this app',
  },
  authenticatorGooglePlay: {
    src: authenticatorGooglePlay,
    width: 367,
    height: 255,
    alt: 'Microsoft Authenticator by Microsoft Corporation in Google Play, with the Install button',
    caption: 'Look for this app, then tap Install',
  },
  workdayAppStore: {
    src: workdayAppStore,
    width: 900,
    height: 480,
    alt: 'The Workday app by Workday in the App Store',
    caption: 'The Workday app',
  },
  workdayGooglePlay: {
    src: workdayGooglePlay,
    width: 900,
    height: 297,
    alt: 'Workday by Workday, Inc. in Google Play, with the Install button',
    caption: 'The Workday app',
  },
  workdayWelcome: {
    src: workdayWelcome,
    width: 689,
    height: 1200,
    alt: 'Workday welcome screen with the Log In button highlighted',
    caption: 'Tap Log In',
  },
  workdayOrgId: {
    src: workdayOrgId,
    width: 900,
    height: 326,
    alt: 'Enter or scan your Organization ID, with canalbarge typed in',
    caption: 'Type the Organization ID',
  },
  microsoftSignIn: {
    src: microsoftSignIn,
    width: 900,
    height: 620,
    alt: 'Microsoft Sign in screen asking for your username',
    caption: 'Enter your username',
  },
  microsoftPassword: {
    src: microsoftPassword,
    width: 900,
    height: 593,
    alt: 'Microsoft Enter password screen with the password box highlighted',
    caption: 'Type your password yourself',
  },
  authenticatorPairLink: {
    src: authenticatorPairLink,
    width: 817,
    height: 1056,
    alt: 'Set up your account in the app, with the link "Pair your account to the app by clicking this link" highlighted',
    caption: 'Tap this link',
  },
  authenticatorApprove: {
    src: authenticatorApprove,
    width: 374,
    height: 694,
    alt: 'Authenticator sign-in request asking for the number shown on your Workday screen, with an Approve button',
    caption: 'Type the number, then Approve',
  },
  mfaChooseAccount: {
    src: mfaChooseAccount,
    width: 494,
    height: 694,
    alt: 'Authenticator Add account screen with Work or school account highlighted',
    caption: '1. Choose Work or school account',
  },
  mfaScanQr: {
    src: mfaScanQr,
    width: 494,
    height: 694,
    alt: 'Authenticator Add work or school account screen with Scan QR code',
    caption: '2. Select Scan QR code',
  },
  mfaApprove: {
    src: mfaApprove,
    width: 494,
    height: 694,
    alt: 'Authenticator sign-in request asking for the number shown on your computer, with an Approve button',
    caption: '3. Approve the test',
  },
} satisfies Record<string, Shot>;
