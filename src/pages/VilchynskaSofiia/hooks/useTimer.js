import { useEffect } from 'react';

import { MS_IN_SECOND, TIMER_INTERVAL_MS } from '../constants/game';

export function useTimer(isRunning, onTick) {
  useEffect(() => {
    if (!isRunning) {
      return undefined;
    }

    const startedAt = Date.now();
    const intervalId = setInterval(() => {
      onTick(Math.floor((Date.now() - startedAt) / MS_IN_SECOND));
    }, TIMER_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isRunning, onTick]);
}
