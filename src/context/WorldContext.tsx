import React, { useEffect, useMemo, useState } from 'react';
import { getWorldSequence } from '../data/heroWorlds';
import { useTheme } from './theme';
import { WorldContext } from './worldCycle';

/**
 * Isolates world backdrop cycling into its own context so only the Hero canopy
 * and Footer subscribe, preventing full-page React re-renders every 7 seconds.
 */
export const WorldProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useTheme();
  const themeMode = theme === 'dark' ? 'dark' : 'light';
  const [loopState, setLoopState] = useState<{ prev: number | null; curr: number }>({
    prev: null,
    curr: 0,
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let clearPrevTimeout = 0;

    const timerId = window.setInterval(() => {
      if (document.hidden) return;
      setLoopState((prev) => ({
        prev: prev.curr,
        curr: (prev.curr + 1) % 5,
      }));
      window.clearTimeout(clearPrevTimeout);
      // Drop the previous world video decoder right after the 1.1s crossfade finishes
      clearPrevTimeout = window.setTimeout(() => {
        setLoopState((prev) => (prev.prev === null ? prev : { ...prev, prev: null }));
      }, 1250);
    }, 7000);

    return () => {
      window.clearInterval(timerId);
      window.clearTimeout(clearPrevTimeout);
    };
  }, []);

  const value = useMemo(() => {
    const worldSequence = getWorldSequence(themeMode);
    return {
      currentWorld: worldSequence[loopState.curr % worldSequence.length],
      previousWorld:
        loopState.prev !== null ? worldSequence[loopState.prev % worldSequence.length] : null,
    };
  }, [loopState.curr, loopState.prev, themeMode]);

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
};
