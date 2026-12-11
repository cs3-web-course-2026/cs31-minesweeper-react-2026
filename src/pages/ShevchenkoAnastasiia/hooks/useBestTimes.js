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

function mergeBestTimes(storedTimes, currentTimes) {
  return Object.keys(DIFFICULTY_CONFIG).reduce((result, difficulty) => {
    const candidates = [
      storedTimes[difficulty],
      currentTimes[difficulty],
    ].filter(Number.isFinite);

    return candidates.length > 0
      ? { ...result, [difficulty]: Math.min(...candidates) }
      : result;
  }, {});
}

function isSameBestTimes(first, second) {
  return Object.keys(DIFFICULTY_CONFIG).every(
    (difficulty) => first[difficulty] === second[difficulty],
  );
}

export function loadBestTimes() {
  try {
    const storedValue = localStorage.getItem(BEST_TIMES_STORAGE_KEY);

    return normalizeBestTimes(storedValue ? JSON.parse(storedValue) : {});
  } catch {
    return {};
  }
}

export function usePersistBestTimes(bestTimes, onMerged) {
  useEffect(() => {
    try {
      const mergedTimes = mergeBestTimes(
        loadBestTimes(),
        normalizeBestTimes(bestTimes),
      );

      localStorage.setItem(BEST_TIMES_STORAGE_KEY, JSON.stringify(mergedTimes));

      if (!isSameBestTimes(mergedTimes, bestTimes)) {
        onMerged(mergedTimes);
      }
    } catch {
      return;
    }
  }, [bestTimes, onMerged]);
}
