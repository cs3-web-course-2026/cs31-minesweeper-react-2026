import { useEffect } from 'react';

import { MS_PER_SECOND, TIMER_POLL_INTERVAL_MS } from '../constants/game';

export function useTimer(isRunning, startedAt, onElapsedChange) {
  useEffect(() => {
    if (!isRunning || startedAt === null) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      const seconds = Math.floor((Date.now() - startedAt) / MS_PER_SECOND);

      onElapsedChange(Math.max(seconds, 0));
    }, TIMER_POLL_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isRunning, startedAt, onElapsedChange]);
}