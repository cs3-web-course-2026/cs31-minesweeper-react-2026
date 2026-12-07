import { useSelector } from '../../store/storeContext';
import { selectGameStatus, selectGameTime } from '../../store/minesweeperSlice';
import styles from './GameStatus.module.css';

export function GameStatus() {
  const status = useSelector(selectGameStatus);
  const gameTime = useSelector(selectGameTime);

  if (status === 'process') return null;

  const isWin = status === 'win';
  const bannerClass = `${styles.banner} ${isWin ? styles.win : styles.lose}`;
  const message = isWin
    ? `Перемога! Усі міни знайдено за ${gameTime} сек.`
    : 'Ви натрапили на міну! Спробуйте ще раз.';

  return (
    <div className={bannerClass} role="status" aria-live="polite">
      {message}
    </div>
  );
}