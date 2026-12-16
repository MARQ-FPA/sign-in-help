import { useCallback, useEffect, useState } from 'react';

export type GuideId = 'workday' | 'mfa';

const GUIDES: readonly GuideId[] = ['workday', 'mfa'];

function fromHash(): GuideId {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return (GUIDES as readonly string[]).includes(hash) ? (hash as GuideId) : 'workday';
}

/**
 * The open guide lives in the URL hash (`#workday`, `#mfa`), so IT can link
 * straight to one. Replacing the entry rather than pushing keeps the back button
 * for leaving the page.
 */
export function useGuide() {
  const [guide, setGuideState] = useState<GuideId>(fromHash);

  useEffect(() => {
    const onHashChange = () => setGuideState(fromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const setGuide = useCallback((next: GuideId) => {
    const url = new URL(window.location.href);
    url.hash = next;
    window.history.replaceState(null, '', url);
    setGuideState(next);
  }, []);

  return { guide, setGuide };
}
