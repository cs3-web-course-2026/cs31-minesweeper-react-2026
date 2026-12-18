import { GAME_STATUS } from '../constants/game';
import styles from './GameStatus.module.css';

function GameStatus({ gameStatus }) {
  let message = '';
  if (gameStatus === GAME_STATUS.WIN) {
    message = 'You win!';
  }
  if (gameStatus === GAME_STATUS.LOSE) {
    message = 'You lost!';
  }

  return (
    <p
      className={styles.status}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      {message}
    </p>
  );
}

export default GameStatus;
