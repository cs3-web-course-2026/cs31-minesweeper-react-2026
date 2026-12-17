import styles from './MineCounter.module.css';

function formatCounter(value) {
  return String(Math.max(value, 0)).padStart(3, '0');
}

function MineCounter({ minesRemaining }) {
  return (
    <div className={styles.counter} role="status" aria-live="polite">
      {formatCounter(minesRemaining)}
    </div>
  );
}

export default MineCounter;
