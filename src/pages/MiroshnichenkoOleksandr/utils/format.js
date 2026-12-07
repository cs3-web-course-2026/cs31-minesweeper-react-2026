import { COUNTER_DIGITS, COUNTER_MAX } from '../constants/game';

export function formatCounter(value) {
  const clampedValue = Math.min(Math.max(value, 0), COUNTER_MAX);

  return String(clampedValue).padStart(COUNTER_DIGITS, '0');
}
