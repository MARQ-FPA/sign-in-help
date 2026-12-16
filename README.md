# Sign-in Help

A public, mobile-first page that walks people through:

- **Workday mobile app**: installing Microsoft Authenticator and Workday, the
  Organization ID, the first sign-in, and pairing Authenticator (iPhone and Android).
- **Microsoft Authenticator for company websites**: the "Keep your account secure"
  MFA setup that uses a computer and a phone.

Live at **https://marq-fpa.github.io/sign-in-help/**. Link straight to a guide with
`#workday` or `#mfa`, and to a phone with `?device=iphone` or `?device=android`, for
example `https://marq-fpa.github.io/sign-in-help/?device=android#workday`.

It replaces five PDFs (Workday Mobile Log In for iPhone and Android, short and long,
and the Vessel MFA Guide for MS Authenticator) with one page that picks the reader's
phone, shows only the steps for it, and remembers which steps they have ticked off
while they switch between apps.

## Changing the content

| What                                                          | Where                                                                                         |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Organization ID, account name, help desk contact, store links | [`src/config.ts`](src/config.ts)                                                              |
| Workday steps                                                 | [`src/features/workday/WorkdayGuide.tsx`](src/features/workday/WorkdayGuide.tsx)              |
| Authenticator (MFA) steps                                     | [`src/features/mfa/MfaGuide.tsx`](src/features/mfa/MfaGuide.tsx)                              |
| Screenshots and their alt text                                | [`src/assets/screens/`](src/assets/screens), [`src/shared/screens.ts`](src/shared/screens.ts) |

**Help desk contact.** `HELP_DESK_PHONE` and `HELP_DESK_EMAIL` in `src/config.ts`
drive the tap-to-call and tap-to-email buttons in each guide's help card, the call
button in the header, and the footer. The source PDFs printed `(XXX) XXX-XXXX`; the
real number came from IT. Set either to `''` to hide it.

Screenshots are WebP, at most 900 px wide, so the whole page stays light on a vessel
connection. Keep new ones the same way and add their real `width`/`height` in
`screens.ts`. The source PDFs are not committed.

## Look and feel

The page follows mtc-frontend: React 19, MUI 9, the Flat 2.0 `@marq-fpa/theme`
(light, dark and system modes). No Tailwind. The header carries the Traust Marine
Transportation logo.

**Theme.** `src/theme/*.ts` (except `index.ts`) are verbatim copies of
`MARQ-FPA/mtc-frontend` `packages/theme/src`; each file's header names the commit.
They are copied rather than installed because `@marq-fpa/*` packages live in GitHub
Packages, which needs a token even to read, and this public repo should build
anywhere with no secrets. Do not restyle them here. To pick up a theme change, copy
the files again from mtc-frontend and update the header commit. `ColorModeToggle` is a
copy of the `@marq-fpa/ui` component of the same name.

**Logo.** `src/assets/brand/traust-logo.png` (and its `-dark` twin, white wordmark
for dark mode) and `public/favicon.png` (the red badge) were cut from the logo strip
in the source PDFs, so they are only 75 px tall: sharp at header size, but replace
them with official artwork (ideally SVG) when marketing can supply it. Keep the
`width`/`height` in `TraustLogo.tsx` in step with the files.

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:5190
pnpm run ci       # lint, typecheck + build, tests
```

## Deploy

Pushing to `main` runs [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml):
lint, tests and build, then publish `dist/` to GitHub Pages. Pull requests run the
same checks without deploying. The build uses a relative base path, so the site
keeps working if the repo is renamed or given a custom domain.
