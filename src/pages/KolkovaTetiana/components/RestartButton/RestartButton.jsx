import { useSelector, useDispatch } from '../../store/storeContext';
import { selectGameStatus, restartGame } from '../../store/minesweeperSlice';
import styles from './RestartButton.module.css';

export function RestartButton() {
  const dispatch = useDispatch();
  const status = useSelector(selectGameStatus);

  const getEmoji = () => {
    if (status === 'win') return '😎';
    if (status === 'lose') return '😵';
    return '🙂';
  };

  return (
    <button
      type="button"
      className={styles.resetBtn}
      onClick={() => dispatch(restartGame())}
      aria-label="Почати нову гру"
      title="Нова гра"
    >
      {getEmoji()}
    </button>
  );
}