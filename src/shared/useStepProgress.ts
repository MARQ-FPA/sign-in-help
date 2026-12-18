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

  const reset = useCallback(() => save([]), [save]);

  const doneSet = useMemo(() => new Set(done), [done]);
  const nextId = stepIds.find((id) => !doneSet.has(id)) ?? null;

  /**
   * Tick a step; when it becomes done, bring the next unfinished step into view.
   * A done step folds up to its title at once (StepCard), so by the next frame the
   * layout is final and the scroll lands on the right step.
   */
  const complete = useCallback(
    (id: string) => {
      if (doneSet.has(id)) {
        save(done.filter((d) => d !== id));
        return;
      }
      save([...done, id]);
      const after = stepIds.slice(stepIds.indexOf(id) + 1).find((s) => !doneSet.has(s));
      if (after) scrollToStepSoon(after);
    },
    [done, doneSet, save, stepIds],
  );

  /** For "Already have the app?" links: tick every step before `id`, then jump to it. */
  const skipTo = useCallback(
    (id: string) => {
      const newlyDone = stepIds.slice(0, stepIds.indexOf(id)).filter((s) => !doneSet.has(s));
      save([...done, ...newlyDone]);
      scrollToStepSoon(id);
    },
    [done, doneSet, save, stepIds],
  );

  /** Props for a StepCard: its done state, whether it is next, and the toggle. */
  const stepProps = (id: string) => ({
    id,
    done: doneSet.has(id),
    isNext: doneSet.size > 0 && id === nextId,
    onToggle: () => complete(id),
  });

  return {
    done: doneSet,
    count: doneSet.size,
    total: stepIds.length,
    nextId,
    reset,
    skipTo,
    stepProps,
  };
}

/** Scroll after React has re-rendered, so steps that just folded are already short. */
function scrollToStepSoon(id: string) {
  window.requestAnimationFrame(() => window.requestAnimationFrame(() => scrollToStep(id)));
}

export function scrollToStep(id: string) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById(`step-${id}`)
    ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

export type StepProgress = ReturnType<typeof useStepProgress>;
