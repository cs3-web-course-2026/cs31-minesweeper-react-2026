import Board from './components/Board';
import GameHeader from './components/GameHeader';
import GameStatus from './components/GameStatus';
import { useGameState } from './hooks/useGameState';
import { isGameOver } from './utils/checks';

import styles from './Game.module.css';

function VilchynskaSofiia() {
  const {
    board,
    status,
    elapsedSeconds,
    flagsLeft,
    revealCellAt,
    toggleFlagAt,
    restart,
  } = useGameState();

  return (
    <div className={styles.page} lang="uk">
      <main className={styles.game} data-status={status}>
        <div className={styles.innerBorder}>
          <GameHeader
            flagsLeft={flagsLeft}
            elapsedSeconds={elapsedSeconds}
            onRestart={restart}
          />
          <Board
            board={board}
            isGameOver={isGameOver(status)}
            onReveal={revealCellAt}
            onFlag={toggleFlagAt}
          />
        </div>
        <GameStatus status={status} />
      </main>
    </div>
  );
}

export default VilchynskaSofiia;
