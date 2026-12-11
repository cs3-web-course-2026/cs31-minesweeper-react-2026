import { ARIA_LABEL } from '../constants/game';

import styles from './RestartButton.module.css';

function RestartButton({ onRestart }) {
  return (
    <button
      type="button"
      className={styles.restartButton}
      aria-label={ARIA_LABEL.RESTART}
      onClick={onRestart}
    />
  );
}

export default RestartButton;
