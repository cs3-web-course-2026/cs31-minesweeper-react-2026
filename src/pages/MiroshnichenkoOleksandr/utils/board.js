import { CELL_STATE, CELL_TYPE, NEIGHBOR_OFFSETS } from '../constants/game';
import { isMine } from './checks';

function isInBounds(board, row, col) {
  return row >= 0 && row < board.length && col >= 0 && col < board[row].length;
}

export function getNeighbors(board, row, col) {
  return NEIGHBOR_OFFSETS.map(([rowOffset, colOffset]) => [
    row + rowOffset,
    col + colOffset,
  ]).filter(([neighborRow, neighborCol]) =>
    isInBounds(board, neighborRow, neighborCol),
  );
}

function countNeighborMines(board, row, col) {
  return getNeighbors(board, row, col).filter(([neighborRow, neighborCol]) =>
    isMine(board[neighborRow][neighborCol]),
  ).length;
}

function pickMinePositions(cellsCount, mineCount, getRandomNumber) {
  const minePositions = new Set();

  while (minePositions.size < mineCount) {
    minePositions.add(Math.floor(getRandomNumber() * cellsCount));
  }

  return minePositions;
}

function createCell(type) {
  return { type, neighborMines: 0, state: CELL_STATE.CLOSED };
}

// getRandomNumber returns a number in [0, 1), like Math.random.
export function createBoard({ rows, cols, mineCount }, getRandomNumber) {
  const minePositions = pickMinePositions(
    rows * cols,
    mineCount,
    getRandomNumber,
  );
  const boardWithMines = Array.from({ length: rows }, (_unusedRow, row) =>
    Array.from({ length: cols }, (_unusedCol, col) =>
      createCell(
        minePositions.has(row * cols + col) ? CELL_TYPE.MINE : CELL_TYPE.EMPTY,
      ),
    ),
  );

  return boardWithMines.map((boardRow, row) =>
    boardRow.map((cell, col) => ({
      ...cell,
      neighborMines: countNeighborMines(boardWithMines, row, col),
    })),
  );
}

export function updateCell(board, targetRow, targetCol, update) {
  return board.map((boardRow, row) =>
    row === targetRow
      ? boardRow.map((cell, col) => (col === targetCol ? update(cell) : cell))
      : boardRow,
  );
}
