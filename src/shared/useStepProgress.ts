import { useCallback, useMemo, useState } from 'react';
import { readStored, writeStored } from './storage';

/**
 * Which steps of a guide the reader has ticked off, remembered on this phone.
 *
 * People follow these guides on the same phone they are setting up, so they leave
 * for the App Store, Authenticator and Workday and come back. Remembering where
 * they were saves them from re-reading from the top every time.
 */
export function useStepProgress(guideId: string, stepIds: readonly string[]) {
  const key = `progress:${guideId}`;
  const [done, setDone] = useState<string[]>(() => {
    const stored = readStored<unknown>(key, []);
    return Array.isArray(stored) ? stored.filter((id) => stepIds.includes(id)) : [];
  });

  const save = useCallback(
    (next: string[]) => {
      writeStored(key, next);
      setDone(next);
    },
    [key],
  );

  const toggle = useCallback(
    (id: string) => save(done.includes(id) ? done.filter((d) => d !== id) : [...done, id]),
    [done, save],
  );

  const reset = useCallback(() => save([]), [save]);

  const doneSet = useMemo(() => new Set(done), [done]);
  const nextId = stepIds.find((id) => !doneSet.has(id)) ?? null;

  /** Tick a step; when it becomes done, bring the next unfinished step into view. */
  const complete = useCallback(
    (id: string) => {
      const wasDone = doneSet.has(id);
      toggle(id);
      if (wasDone) return;
      const after = stepIds.slice(stepIds.indexOf(id) + 1).find((s) => !doneSet.has(s));
      if (after) window.requestAnimationFrame(() => scrollToStep(after));
    },
    [doneSet, stepIds, toggle],
  );

  /** Props for a StepCard: its done state, whether it is next, and the toggle. */
  const stepProps = (id: string) => ({
    id,
    done: doneSet.has(id),
    isNext: doneSet.size > 0 && id === nextId,
    onToggle: () => complete(id),
  });

  return { done: doneSet, count: doneSet.size, total: stepIds.length, nextId, reset, stepProps };
}

export function scrollToStep(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById(`step-${id}`)
    ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

export type StepProgress = ReturnType<typeof useStepProgress>;
