import {
  CELL_STATE,
  CELL_TYPE,
  MINES_ERROR_MESSAGE,
  NEIGHBOR_OFFSETS,
} from '../constants/game';

import { isInBounds } from './checks';

export function createCellKey(row, col) {
  return `${row}-${col}`;
}

function createCell() {
  return {
    type: CELL_TYPE.EMPTY,
    neighborMines: 0,
    state: CELL_STATE.CLOSED,
  };
}

function createEmptyBoard(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, createCell),
  );
}

export function getNeighbors(board, row, col) {
  return NEIGHBOR_OFFSETS.map(([rowOffset, colOffset]) => ({
    row: row + rowOffset,
    col: col + colOffset,
  })).filter((neighbor) => isInBounds(board, neighbor.row, neighbor.col));
}

function placeMines(board, minesCount, random) {
  const rows = board.length;
  const cols = board[0].length;
  const mineKeys = new Set();

  while (mineKeys.size < minesCount) {
    const mineRow = Math.floor(random() * rows);
    const mineCol = Math.floor(random() * cols);

    mineKeys.add(createCellKey(mineRow, mineCol));
  }

  return board.map((boardRow, row) =>
    boardRow.map((cell, col) =>
      mineKeys.has(createCellKey(row, col))
        ? { ...cell, type: CELL_TYPE.MINE }
        : cell,
    ),
  );
}

function countNeighborMines(board, row, col) {
  return getNeighbors(board, row, col).filter(
    (neighbor) => board[neighbor.row][neighbor.col].type === CELL_TYPE.MINE,
  ).length;
}

function addNeighborMineCounts(board) {
  return board.map((boardRow, row) =>
    boardRow.map((cell, col) =>
      cell.type === CELL_TYPE.MINE
        ? cell
        : { ...cell, neighborMines: countNeighborMines(board, row, col) },
    ),
  );
}

export function createBoard(rows, cols, minesCount, random = Math.random) {
  if (minesCount >= rows * cols) {
    throw new RangeError(MINES_ERROR_MESSAGE);
  }

  const emptyBoard = createEmptyBoard(rows, cols);
  const boardWithMines = placeMines(emptyBoard, minesCount, random);

  return addNeighborMineCounts(boardWithMines);
}
