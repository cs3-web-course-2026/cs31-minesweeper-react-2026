import { CELL_STATE, CELL_TYPE } from '../constants/game';
import { getNeighbourPositions } from './board';

function updateCell(board, row, col, changes) {
  return board.map((boardRow, rowIndex) =>
    rowIndex === row
      ? boardRow.map((cell, colIndex) =>
          colIndex === col ? { ...cell, ...changes } : cell,
        )
      : boardRow,
  );
}

export function toggleFlag(board, row, col) {
  const cell = board[row][col];

  if (cell.state === CELL_STATE.OPEN) {
    return board;
  }

  const nextState =
    cell.state === CELL_STATE.FLAGGED ? CELL_STATE.CLOSED : CELL_STATE.FLAGGED;

  return updateCell(board, row, col, { state: nextState });
}

export function revealCell(board, row, col) {
  const cell = board[row][col];

  if (cell.state !== CELL_STATE.CLOSED) {
    return board;
  }

  let revealedBoard = updateCell(board, row, col, { state: CELL_STATE.OPEN });
  const revealedCell = revealedBoard[row][col];

  if (revealedCell.type === CELL_TYPE.MINE || revealedCell.neighborMines > 0) {
    return revealedBoard;
  }

  getNeighbourPositions(revealedBoard, row, col).forEach((position) => {
    revealedBoard = revealCell(revealedBoard, position.row, position.col);
  });

  return revealedBoard;
}

export function revealAllMines(board) {
  return board.map((boardRow) =>
    boardRow.map((cell) =>
      cell.type === CELL_TYPE.MINE && cell.state !== CELL_STATE.FLAGGED
        ? { ...cell, state: CELL_STATE.OPEN }
        : cell,
    ),
  );
}
