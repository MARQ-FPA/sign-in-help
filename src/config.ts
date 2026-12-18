/**
 * Everything on the page that IT may need to change, in one place.
 * Edit, commit to main, and the site redeploys.
 */

/** Workday Organization ID the app asks for on first launch. */
export const ORGANIZATION_ID = 'canalbarge';

/** What the sign-in screens call the account people use. */
export const ACCOUNT_NAME = 'Traust Marine';

/**
 * IT Help Desk contact, shown as tap-to-call and tap-to-email buttons. Either may be
 * set to '' to hide it; with both empty the page just says "contact the IT Help Desk".
 */
export const HELP_DESK_PHONE = '504-736-1991';
export const HELP_DESK_EMAIL = 'help@traustmarine.com';

/**
 * `tel:` link for the help desk, in international form so it dials from a phone
 * roaming abroad: a ten-digit number is taken as US (+1), one written with `+` keeps it.
 */
export function helpDeskTel(phone: string = HELP_DESK_PHONE): string {
  const digits = phone.replace(/\D/g, '');
  if (phone.trim().startsWith('+')) return `tel:+${digits}`;
  return `tel:${digits.length === 10 ? `+1${digits}` : digits}`;
}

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

/** A company website used as the example in the Authenticator guide. */
export const EXAMPLE_SITE = {
  name: 'Outlook on the web',
  href: 'https://outlook.office.com',
  label: 'outlook.office.com',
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
] as const;
