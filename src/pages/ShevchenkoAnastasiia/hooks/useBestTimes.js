import { useEffect } from 'react';

import { BEST_TIMES_STORAGE_KEY, DIFFICULTY_CONFIG } from '../constants/game';

function normalizeBestTimes(value) {
  if (!value || typeof value !== 'object') {
    return {};
  }

  return Object.keys(DIFFICULTY_CONFIG).reduce((result, difficulty) => {
    const seconds = value[difficulty];

    return Number.isFinite(seconds) && seconds >= 0
      ? { ...result, [difficulty]: seconds }
      : result;
  }, {});
}

export function loadBestTimes() {
  try {
    const storedValue = localStorage.getItem(BEST_TIMES_STORAGE_KEY);

    return normalizeBestTimes(storedValue ? JSON.parse(storedValue) : {});
  } catch {
    return {};
  }
}

export function usePersistBestTimes(bestTimes) {
  useEffect(() => {
    try {
      localStorage.setItem(BEST_TIMES_STORAGE_KEY, JSON.stringify(bestTimes));
    } catch {
      return;
    }
  }, [bestTimes]);
}