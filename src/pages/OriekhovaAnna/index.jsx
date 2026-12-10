import { useEffect, useState } from 'react';
import Board from './components/Board';
import GameStatus from './components/GameStatus';
import RestartButton from './components/RestartButton';
import SurvivalGuide from './components/SurvivalGuide';
import Timer from './components/Timer';
import {
  countFlaggedCells,
  DEFAULT_COLS,
  DEFAULT_MINES_COUNT,
  DEFAULT_ROWS,
  GAME_STATUS,
  generateField,
  openCell,
  TIMER_INTERVAL_MS,
  toggleFlag,
} from './gameLogic';
import bannerImg from './images/twd-banner.jpg';
import emblemImg from './images/twd-emblem.jpg';
import styles from './WalkingSweeper.module.css';

const COUNTER_PAD_LENGTH = 2;

function formatFlaresCounter(count) {
  return count < 0
    ? String(count)
    : String(count).padStart(COUNTER_PAD_LENGTH, '0');
}

function OriekhovaAnna() {
  const [board, setBoard] = useState(() =>
    generateField(DEFAULT_ROWS, DEFAULT_COLS, DEFAULT_MINES_COUNT),
  );
  const [status, setStatus] = useState(GAME_STATUS.PROCESS);
  const [gameTime, setGameTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [triggeredCell, setTriggeredCell] = useState(null);

  useEffect(() => {
    if (!isTimerRunning || status !== GAME_STATUS.PROCESS) {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setGameTime((prevTime) => prevTime + 1);
    }, TIMER_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [isTimerRunning, status]);

  const handleOpenCell = (row, col) => {
    const result = openCell(board, row, col, status);

    if (!result.changed) {
      return;
    }

    setBoard(result.board);
    setStatus(result.status);
    setTriggeredCell(result.triggeredCell);
    setIsTimerRunning(result.status === GAME_STATUS.PROCESS);
  };

  const handleToggleFlag = (row, col) => {
    const result = toggleFlag(board, row, col, status);

    if (!result.changed) {
      return;
    }

    setBoard(result.board);
    setIsTimerRunning(true);
  };

  const handleRestart = () => {
    setBoard(generateField(DEFAULT_ROWS, DEFAULT_COLS, DEFAULT_MINES_COUNT));
    setStatus(GAME_STATUS.PROCESS);
    setGameTime(0);
    setIsTimerRunning(false);
    setTriggeredCell(null);
  };

  const remainingFlares = DEFAULT_MINES_COUNT - countFlaggedCells(board);

  return (
    <div className={styles.page}>
      <div className={styles.gameShell}>
        <header className={styles.gameHeader}>
          <div className={styles.heroBanner}>
            <img
              src={bannerImg}
              alt="Abandoned highway at dusk with distant walkers"
              className={styles.heroBannerImg}
            />
            <div className={styles.heroBannerOverlay}>
              <div className={styles.titleRow}>
                <div className={styles.brand}>
                  <img
                    src={emblemImg}
                    alt="Sheriff hat and Lucille barbed-wire bat emblem"
                    className={styles.brandEmblem}
                  />
                  <div>
                    <h1 className={styles.gameTitle}>The Walking Sweeper</h1>
                    <p className={styles.gameSubtitle}>
                      Alexandria Safe-Zone · Carl, Stay in the House!
                    </p>
                  </div>
                </div>
                <span className={styles.warningTape}>
                  {"Don't Open · Dead Inside"}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.hud}>
            <div
              className={styles.hudCard}
              aria-label="Remaining flares counter"
            >
              <span className={styles.hudLabel}>Flares Left</span>
              <span className={styles.hudValue}>
                {formatFlaresCounter(remainingFlares)}
              </span>
            </div>

            <RestartButton onRestart={handleRestart} />

            <Timer gameTime={gameTime} />
          </div>

          <GameStatus status={status} triggeredCell={triggeredCell} />
        </header>

        <div className={styles.barbedDivider} aria-hidden="true">
          <span>×—×—×—×—×—×—×—×—×—×—×—×—×</span>
        </div>

        <main className={styles.gameMain}>
          <Board
            board={board}
            status={status}
            triggeredCell={triggeredCell}
            onOpenCell={handleOpenCell}
            onToggleFlag={handleToggleFlag}
          />

          <SurvivalGuide />
        </main>
      </div>
    </div>
  );
}

export default OriekhovaAnna;
