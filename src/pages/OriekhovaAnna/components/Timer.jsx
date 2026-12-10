import { formatTime } from '../gameLogic';
import styles from '../WalkingSweeper.module.css';

function Timer({ gameTime }) {
  return (
    <div className={styles.hudCard} aria-label="Outbreak timer">
      <span className={styles.hudLabel}>Day / Time</span>
      <span className={styles.hudValue}>{formatTime(gameTime)}</span>
    </div>
  );
}

export default Timer;
