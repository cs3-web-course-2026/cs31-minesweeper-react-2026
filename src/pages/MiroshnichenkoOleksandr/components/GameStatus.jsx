import { STATUS_MESSAGES } from '../constants/game';

import styles from './GameStatus.module.css';

function GameStatus({ gameStatus }) {
  return (
    <p className={styles.message} role="status">
      {STATUS_MESSAGES[gameStatus]}
    </p>
  );
}

export default GameStatus;
