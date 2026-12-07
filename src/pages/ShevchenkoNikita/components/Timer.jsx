import styles from './Timer.module.css';

function Timer({ elapsedSeconds }) {
  return (
    <div
      className={styles.timer}
      role="timer"
      aria-label={`${elapsedSeconds} seconds`}
    >
      {String(elapsedSeconds).padStart(3, '0')}
    </div>
  );
}

export default Timer;
