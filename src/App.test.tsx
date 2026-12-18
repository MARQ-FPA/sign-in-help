import { fireEvent, render, screen, within } from '@testing-library/react';
import { ThemeProvider } from '@mui/material';
import { describe, expect, it } from 'vitest';
import { mtcTheme } from './theme';
import { App } from './App';
import { HELP_DESK_EMAIL, HELP_DESK_PHONE, ORGANIZATION_ID, helpDeskTel } from './config';
import { detectDevice } from './shared/device';

function renderApp() {
  return render(
    <ThemeProvider theme={mtcTheme} defaultMode="light">
      <App />
    </ThemeProvider>,
  );
}

describe('guide picker', () => {
  it('opens the Workday guide by default', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { name: 'Authenticator and Workday Guide' }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(ORGANIZATION_ID).length).toBeGreaterThan(0);
  });

  it('switches to the Authenticator guide and records it in the hash', () => {
    renderApp();
    fireEvent.click(
      screen.getByRole('button', { name: /Authenticator If you have a computer and a cell phone/ }),
    );
    expect(
      screen.getByRole('heading', { name: 'Microsoft Authenticator Guide' }),
    ).toBeInTheDocument();
    expect(window.location.hash).toBe('#mfa');
  });

  it('opens the guide a shared link points at', () => {
    window.history.replaceState(null, '', '/#mfa');
    renderApp();
    expect(
      screen.getByRole('heading', { name: 'Microsoft Authenticator Guide' }),
    ).toBeInTheDocument();
  });
});

describe('phone picker', () => {
  it('swaps store links and wording between iPhone and Android', () => {
    window.history.replaceState(null, '', '/?device=iphone');
    renderApp();
    const step2 = screen.getByRole('region', { name: 'Install Workday' });
    expect(
      within(step2).getByRole('link', { name: 'Get Workday on the App Store' }),
    ).toHaveAttribute('href', expect.stringContaining('apps.apple.com'));

    fireEvent.click(screen.getByRole('button', { name: 'Android' }));
    expect(within(step2).getByRole('link', { name: 'Get Workday on Google Play' })).toHaveAttribute(
      'href',
      expect.stringContaining('play.google.com'),
    );
    expect(window.localStorage.getItem('sign-in-help:device')).toBe('"android"');
  });

  it('detects the phone from the browser', () => {
    expect(detectDevice('Mozilla/5.0 (Linux; Android 14; Pixel 8)', 5)).toBe('android');
    expect(detectDevice('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', 5)).toBe(
      'iphone',
    );
    // iPadOS identifies as a Mac but has touch.
    expect(detectDevice('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 5)).toBe('iphone');
    expect(detectDevice('Mozilla/5.0 (Windows NT 10.0; Win64; x64)', 0)).toBeNull();
  });
});

describe('step progress', () => {
  it('ticks a step off, remembers it, and can start over', () => {
    const { unmount } = renderApp();
    fireEvent.click(screen.getByRole('button', { name: 'Mark step 1 done' }));
    expect(screen.getByText('1 of 7 steps done')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Step 1 done' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Coming back from the App Store reloads the page; progress survives.
    unmount();
    renderApp();
    expect(screen.getByText('1 of 7 steps done')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Start over' }));
    expect(screen.getByText('0 of 7 steps done')).toBeInTheDocument();
  });

  it('ignores a corrupt saved value', () => {
    window.localStorage.setItem('sign-in-help:progress:workday', '{not json');
    renderApp();
    expect(screen.getByText('0 of 7 steps done')).toBeInTheDocument();
  });
});

describe('help desk', () => {
  it('never shows the placeholder number from the source PDFs', () => {
    renderApp();
    expect(screen.queryByText(/XXX/)).not.toBeInTheDocument();
  });

  it('offers tap-to-call and tap-to-email', () => {
    renderApp();
    const card = screen.getByRole('region', { name: 'Having trouble signing in?' });
    expect(
      within(card).getByRole('link', { name: `Call the IT Help Desk at ${HELP_DESK_PHONE}` }),
    ).toHaveAttribute('href', 'tel:+15047361991');
    expect(
      within(card).getByRole('link', { name: `Email the IT Help Desk at ${HELP_DESK_EMAIL}` }),
    ).toHaveAttribute('href', 'mailto:help@traustmarine.com');
    // The sticky header keeps a second call button in reach from anywhere in the guide.
    expect(screen.getAllByRole('link', { name: /Call the IT Help Desk/ })).toHaveLength(2);
  });

  it('builds tel: links with the US country code', () => {
    expect(helpDeskTel('504-736-1991')).toBe('tel:+15047361991');
    expect(helpDeskTel('(504) 736-1991')).toBe('tel:+15047361991');
    expect(helpDeskTel('+44 20 7946 0958')).toBe('tel:+442079460958');
  });
});
