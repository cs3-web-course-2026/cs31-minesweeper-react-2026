import { CELL_STATE } from '../constants/game';
import { getNeighbors } from './board';
import { isMine } from './checks';

export function openCell(board, row, col) {
  const nextBoard = board.map((boardRow) => [...boardRow]);
  const positionsToOpen = [[row, col]];

  while (positionsToOpen.length > 0) {
    const [currentRow, currentCol] = positionsToOpen.pop();
    const cell = nextBoard[currentRow][currentCol];

    if (cell.state !== CELL_STATE.CLOSED) {
      continue;
    }

    nextBoard[currentRow][currentCol] = { ...cell, state: CELL_STATE.OPENED };

    if (!isMine(cell) && cell.neighborMines === 0) {
      positionsToOpen.push(...getNeighbors(nextBoard, currentRow, currentCol));
    }
  }

  return nextBoard;
}
