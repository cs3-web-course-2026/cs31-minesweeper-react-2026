
import { useState, useEffect } from 'react';
import Cell from './Cell';
import Timer from './Timer';
import styles from './Board.module.css';

const SIZE = 8;
const MINES = 10;

function createBoard() {
  const board = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({
      mine: false,
      value: 0,
      revealed: false,
      flagged: false,
    })),
  );

  let placed = 0;

  while (placed < MINES) {
    const row = Math.floor(Math.random() * SIZE);
    const col = Math.floor(Math.random() * SIZE);

    if (!board[row][col].mine) {
      board[row][col].mine = true;
      placed++;
    }
  }

  for (let row = 0; row < SIZE; row++) {
    for (let col = 0; col < SIZE; col++) {
      if (board[row][col].mine) continue;

      let count = 0;

      for (let r = row - 1; r <= row + 1; r++) {
        for (let c = col - 1; c <= col + 1; c++) {
          if (
            r >= 0 &&
            r < SIZE &&
            c >= 0 &&
            c < SIZE &&
            board[r][c].mine
          ) {
            count++;
          }
        }
      }

      board[row][col].value = count;
    }
  }

  return board;
}

function Board() {
  const [board, setBoard] = useState(createBoard);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const flaggedCount = board.flat().filter((cell) => cell.flagged).length;
  const minesLeft = MINES - flaggedCount;

  useEffect(() => {
    if (gameOver) return undefined;

    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [gameOver]);

  function revealCell(row, col) {
    if (
      gameOver ||
      board[row][col].revealed ||
      board[row][col].flagged
    ) {
      return;
    }

    const newBoard = board.map((r) =>
      r.map((cell) => ({ ...cell })),
    );

    if (newBoard[row][col].mine) {
      newBoard.forEach((r) =>
        r.forEach((cell) => {
          if (cell.mine) cell.revealed = true;
        }),
      );

      setGameOver(true);
    } else {
      const queue = [[row, col]];

      while (queue.length > 0) {
        const [currentRow, currentCol] = queue.shift();
        const currentCell = newBoard[currentRow][currentCol];

        if (currentCell.revealed || currentCell.flagged) {
          continue;
        }

        currentCell.revealed = true;

        if (currentCell.value === 0) {
          for (let r = currentRow - 1; r <= currentRow + 1; r++) {
            for (let c = currentCol - 1; c <= currentCol + 1; c++) {
              if (
                r >= 0 &&
                r < SIZE &&
                c >= 0 &&
                c < SIZE &&
                !newBoard[r][c].mine &&
                !newBoard[r][c].revealed &&
                !newBoard[r][c].flagged
              ) {
                queue.push([r, c]);
              }
            }
          }
        }
      }

      const safeCells = newBoard.flat().filter((cell) => !cell.mine);
      const revealedSafeCells = safeCells.filter(
        (cell) => cell.revealed,
      );

      if (revealedSafeCells.length === safeCells.length) {
        setGameOver(true);
        setWon(true);
      }
    }

    setBoard(newBoard);
  }

  function toggleFlag(row, col) {
    if (gameOver || board[row][col].revealed) return;

    const newBoard = board.map((r) =>
      r.map((cell) => ({ ...cell })),
    );

    newBoard[row][col].flagged = !newBoard[row][col].flagged;
    setBoard(newBoard);
  }

  function restartGame() {
    setBoard(createBoard());
    setGameOver(false);
    setWon(false);
    setSeconds(0);
  }

  return (
    <div className={styles.container}>
      <h2>
        {!gameOver && 'Minesweeper'}
        {gameOver && won && 'You won!'}
        {gameOver && !won && 'Game over!'}
      </h2>

      <Timer seconds={seconds} />

      <p>Mines left: {minesLeft}</p>

      <div className={styles.board}>
        {board.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <Cell
              key={`${rowIndex}-${colIndex}`}
              value={cell.mine ? '💣' : cell.value || ''}
              isRevealed={cell.revealed}
              isFlagged={cell.flagged}
              onClick={() => revealCell(rowIndex, colIndex)}
              onRightClick={() => toggleFlag(rowIndex, colIndex)}
            />
          )),
        )}
      </div>

      <button
        type="button"
        className={styles.restart}
        onClick={restartGame}
      >
        Restart
      </button>
    </div>
  );
}

export default Board;
