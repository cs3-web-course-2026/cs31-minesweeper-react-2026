import Board from './components/Board';
import GameStatus from './components/GameStatus';
import MineCounter from './components/MineCounter';
import RestartButton from './components/RestartButton';
import Timer from './components/Timer';
import { useGameState } from './hooks/useGameState';
import styles from './Game.module.css';

function ShevchenkoNikita() {
  const {
    board,
    gameStatus,
    elapsedSeconds,
    minesRemaining,
    explodedMine,
    revealCell,
    toggleFlag,
    restart,
  } = useGameState();

  return (
    <main className={styles.game}>
      <div className={styles.gameContainer}>
        <div className={styles.innerBorder}>
          <header className={styles.gameMenu}>
            <MineCounter minesRemaining={minesRemaining} />
            <RestartButton gameStatus={gameStatus} onRestart={restart} />
            <Timer elapsedSeconds={elapsedSeconds} />
          </header>

          <section className={styles.gameArea}>
            <GameStatus gameStatus={gameStatus} />
            <Board
              board={board}
              explodedMine={explodedMine}
              onReveal={revealCell}
              onFlag={toggleFlag}
            />
          </section>
        </div>
      </div>
    </main>
  );
}

export default ShevchenkoNikita;
