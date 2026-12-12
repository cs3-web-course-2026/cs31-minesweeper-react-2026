import { COUNTER_VARIANT } from '../constants/game';

import styles from './Counter.module.css';
import VisuallyHidden from './VisuallyHidden';

const VARIANT_CLASS_NAMES = {
  [COUNTER_VARIANT.FLAGS]: styles.flags,
  [COUNTER_VARIANT.TIMER]: styles.timer,
};

function Counter({ variant, value, hiddenLabel, ...accessibilityProps }) {
  return (
    <div
      className={`${styles.counter} ${VARIANT_CLASS_NAMES[variant]}`}
      {...accessibilityProps}
    >
      {hiddenLabel && <VisuallyHidden>{hiddenLabel}</VisuallyHidden>}
      <span className={styles.icon} aria-hidden="true" />
      <span className={styles.value}>{value}</span>
    </div>
  );
}

export default Counter;
