import { ARIA_LABEL, COUNTER_VARIANT } from '../constants/game';
import { formatCounter } from '../utils/format';

import Counter from './Counter';

function MineCounter({ flagsLeft }) {
  return (
    <Counter
      variant={COUNTER_VARIANT.FLAGS}
      value={formatCounter(flagsLeft)}
      hiddenLabel={ARIA_LABEL.FLAGS_LEFT}
      role="status"
      aria-live="polite"
    />
  );
}

export default MineCounter;
