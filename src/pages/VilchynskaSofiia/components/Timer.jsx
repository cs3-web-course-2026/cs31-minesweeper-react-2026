import { ARIA_LABEL, COUNTER_VARIANT } from '../constants/game';
import { formatTime } from '../utils/format';

import Counter from './Counter';

function Timer({ elapsedSeconds }) {
  return (
    <Counter
      variant={COUNTER_VARIANT.TIMER}
      value={formatTime(elapsedSeconds)}
      role="timer"
      aria-label={ARIA_LABEL.TIMER}
    />
  );
}

export default Timer;
