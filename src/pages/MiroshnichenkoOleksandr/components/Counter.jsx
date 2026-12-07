import { formatCounter } from '../utils/format';

import styles from './Counter.module.css';

function Counter({ label, value, isLive = false }) {
  return (
    <span className={styles.counter} role={isLive ? 'status' : undefined}>
      <span className={styles.visuallyHidden}>{label}: </span>
      {formatCounter(value)}
    </span>
  );
}

export default Counter;
