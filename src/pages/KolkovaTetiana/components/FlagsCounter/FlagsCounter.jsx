import { useSelector } from '../../store/storeContext';
import { selectRemainingFlags } from '../../store/minesweeperSlice';
import styles from './FlagsCounter.module.css';

export function FlagsCounter() {
  const remainingFlags = useSelector(selectRemainingFlags);

  const formattedFlags =
    remainingFlags < 0
      ? '-' + String(Math.abs(remainingFlags)).padStart(2, '0')
      : String(Math.min(remainingFlags, 999)).padStart(3, '0');

  return (
    <div className={styles.counter} aria-label="Доступні прапорці">
      {formattedFlags}
    </div>
  );
}