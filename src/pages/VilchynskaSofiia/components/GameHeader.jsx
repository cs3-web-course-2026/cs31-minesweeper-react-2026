import MineCounter from './MineCounter';
import RestartButton from './RestartButton';
import Timer from './Timer';

import styles from './GameHeader.module.css';

function GameHeader({ flagsLeft, elapsedSeconds, onRestart }) {
  return (
    <header className={styles.panel}>
      <MineCounter flagsLeft={flagsLeft} />
      <RestartButton onRestart={onRestart} />
      <Timer elapsedSeconds={elapsedSeconds} />
    </header>
  );
}

export default GameHeader;
