import styles from '../WalkingSweeper.module.css';

function RestartButton({ onRestart }) {
  return (
    <button
      type="button"
      className={styles.restartButton}
      aria-label="Start new survival run"
      onClick={onRestart}
    >
      <span className={styles.restartIcon} aria-hidden="true">
        ↻
      </span>
      <span>Survive Again</span>
    </button>
  );
}

export default RestartButton;
