import { useEffect } from 'react';

import { MS_IN_SECOND, TIMER_INTERVAL_MS } from '../constants/game';

export function useTimer(isRunning, onTick) {
  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const startedAt = performance.now();
    const intervalId = setInterval(() => {
      onTick(Math.floor((performance.now() - startedAt) / MS_IN_SECOND));
    }, TIMER_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isRunning, onTick]);
}
