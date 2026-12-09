import { STATUS_FACES } from '../constants/game';

import styles from './RestartButton.module.css';

function RestartButton({ gameStatus, onRestart }) {
  return (
    <button
      type="button"
      className={styles.restartButton}
      aria-label="Restart game"
      onClick={onRestart}
    >
      {STATUS_FACES[gameStatus]}
    </button>
  );
}

export default RestartButton;
