/**
 * Everything on the page that IT may need to change, in one place.
 * Edit, commit to main, and the site redeploys.
 */

/** Workday Organization ID the app asks for on first launch. */
export const ORGANIZATION_ID = 'canalbarge';

/** What the sign-in screens call the account people use. */
export const ACCOUNT_NAME = 'Traust Marine';

/**
 * Phone number for sign-in trouble, e.g. '(504) 555-0100'.
 *
 * The source PDFs still print "(XXX) XXX-XXXX", so this is empty until IT confirms
 * the real number. While it is empty the page says "contact the IT Help Desk"
 * with no number, rather than showing a placeholder.
 */
export const HELP_DESK_PHONE = '';

export const STORE_LINKS = {
  authenticator: {
    iphone: 'https://apps.apple.com/us/app/microsoft-authenticator/id983156458',
    android: 'https://play.google.com/store/apps/details?id=com.azure.authenticator',
  },
  workday: {
    iphone: 'https://apps.apple.com/us/app/workday/id316800034',
    android: 'https://play.google.com/store/apps/details?id=com.workday.workdroidapp',
  },
} as const;

/** Where people can review their registered sign-in methods later. */
export const MY_SIGN_INS_URL = 'https://mysignins.microsoft.com/security-info';

export const MICROSOFT_REFERENCES = [
  {
    label: 'Set up security info from a sign-in page',
    href: 'https://support.microsoft.com/en-US/accounts-billing/work-school/set-up-security-info-from-a-sign-in-page',
  },
  {
    label: 'Add your accounts to Microsoft Authenticator',
    href: 'https://support.microsoft.com/en-us/authenticator/how-to-add-your-accounts-to-microsoft-authenticator',
  },
  {
    label: 'Microsoft Entra MFA licensing',
    href: 'https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-licensing',
  },
] as const;
