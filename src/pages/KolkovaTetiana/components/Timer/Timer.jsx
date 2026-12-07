import { useEffect } from 'react';
import { useSelector, useDispatch } from '../../store/storeContext';
import {
  selectGameTime,
  selectIsTimerRunning,
  selectGameStatus,
  tickTimer,
} from '../../store/minesweeperSlice';
import styles from './Timer.module.css';

export function Timer() {
  const dispatch = useDispatch();
  const gameTime = useSelector(selectGameTime);
  const isTimerRunning = useSelector(selectIsTimerRunning);
  const status = useSelector(selectGameStatus);

  useEffect(() => {
    if (!isTimerRunning || status !== 'process') return undefined;

    const timerId = setInterval(() => {
      dispatch(tickTimer());
    }, 1000);

    return () => clearInterval(timerId);
  }, [isTimerRunning, status, dispatch]);

  const formattedTime = String(Math.min(gameTime, 999)).padStart(3, '0');

  return (
    <div className={styles.counter} aria-label="Таймер гри">
      {formattedTime}
    </div>
  );
}