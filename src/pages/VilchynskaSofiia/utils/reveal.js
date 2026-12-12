import { CELL_STATE, CELL_TYPE } from '../constants/game';

import { createCellKey, getNeighbors } from './board';

function collectCellsToReveal(board, startRow, startCol) {
  const cellKeys = new Set();
  const pendingPositions = [{ row: startRow, col: startCol }];

  while (pendingPositions.length > 0) {
    const { row, col } = pendingPositions.pop();
    const cell = board[row][col];
    const cellKey = createCellKey(row, col);

    if (cellKeys.has(cellKey) || cell.state !== CELL_STATE.CLOSED) {
      continue;
    }

    cellKeys.add(cellKey);

    if (cell.type !== CELL_TYPE.MINE && cell.neighborMines === 0) {
      pendingPositions.push(...getNeighbors(board, row, col));
    }
  }

  return cellKeys;
}

export function revealCell(board, row, col) {
  const cellKeys = collectCellsToReveal(board, row, col);

  return board.map((boardRow, rowIndex) =>
    boardRow.map((cell, colIndex) =>
      cellKeys.has(createCellKey(rowIndex, colIndex))
        ? { ...cell, state: CELL_STATE.OPENED }
        : cell,
    ),
  );
}
