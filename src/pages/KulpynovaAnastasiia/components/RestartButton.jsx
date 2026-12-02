
import styles from './Board.module.css';

function RestartButton({ onRestart }) {
  return (
    <button
      type="button"
      className={styles.restart}
      onClick={onRestart}
    >
      Restart
    </button>
  );
}

export default RestartButton;

