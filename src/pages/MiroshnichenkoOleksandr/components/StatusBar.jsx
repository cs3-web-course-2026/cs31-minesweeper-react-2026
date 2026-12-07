import Counter from './Counter';
import RestartButton from './RestartButton';

import styles from './StatusBar.module.css';

function StatusBar({ flagsLeft, elapsedSeconds, gameStatus, onRestart }) {
  return (
    <header className={styles.statusBar}>
      <Counter label="Flags remaining" value={flagsLeft} isLive />
      <RestartButton gameStatus={gameStatus} onRestart={onRestart} />
      <Counter label="Elapsed time" value={elapsedSeconds} />
    </header>
  );
}

export default StatusBar;
