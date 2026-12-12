import { formatCounter } from '../utils/format';

import styles from './CounterDisplay.module.css';

function CounterDisplay({ icon, label, value, role, live = 'off' }) {
  return (
    <output
      className={styles.counter}
      role={role}
      aria-label={label}
      aria-live={live}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.value}>{formatCounter(value)}</span>
    </output>
  );
}

export default CounterDisplay;