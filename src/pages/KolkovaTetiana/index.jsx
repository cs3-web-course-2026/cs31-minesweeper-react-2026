import { MinesweeperProvider } from './store/store';
import { GameHeader } from './components/GameHeader/GameHeader';
import { GameStatus } from './components/GameStatus/GameStatus';
import { Board } from './components/Board/Board';
import styles from './index.module.css';

export default function KolkovaTetianaMinesweeper() {
  return (
    <MinesweeperProvider>
      <div className={styles.pageWrapper}>
        <main className={styles.gameContainer} aria-label="Гра Сапер">
          <GameHeader />
          <GameStatus />
          <Board />
        </main>
      </div>
    </MinesweeperProvider>
  );
}