import Board from './components/Board';
import GameStatus from './components/GameStatus';
import StatusBar from './components/StatusBar';
import { GAME_STATUS } from './constants/game';
import { useMinesweeper } from './hooks/useMinesweeper';

import styles from './Game.module.css';

// Layout already renders <main>, so the game itself is a labelled <section>.
function MiroshnichenkoOleksandr() {
  const {
    board,
    gameStatus,
    elapsedSeconds,
    flagsLeft,
    openCellAt,
    toggleFlagAt,
    restartGame,
  } = useMinesweeper();

  return (
    <div className={styles.page}>
      <section className={styles.game} aria-label="Minesweeper">
        <StatusBar
          flagsLeft={flagsLeft}
          elapsedSeconds={elapsedSeconds}
          gameStatus={gameStatus}
          onRestart={restartGame}
        />

        <div className={styles.boardWrapper}>
          <Board
            board={board}
            isLost={gameStatus === GAME_STATUS.LOST}
            onOpenCell={openCellAt}
            onToggleFlag={toggleFlagAt}
          />
          <GameStatus gameStatus={gameStatus} />
        </div>
      </section>
    </div>
  );
}

export default MiroshnichenkoOleksandr;
