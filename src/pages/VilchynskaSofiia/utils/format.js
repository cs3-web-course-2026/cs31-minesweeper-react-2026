import {
  COUNTER_DIGITS,
  SECONDS_IN_MINUTE,
  TIME_DIGITS,
} from '../constants/game';

function padTimeUnit(value) {
  return String(value).padStart(TIME_DIGITS, '0');
}

export function formatCounter(value) {
  return String(value).padStart(COUNTER_DIGITS, '0');
}

export function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / SECONDS_IN_MINUTE);
  const seconds = totalSeconds % SECONDS_IN_MINUTE;

  return `${padTimeUnit(minutes)}:${padTimeUnit(seconds)}`;
}
