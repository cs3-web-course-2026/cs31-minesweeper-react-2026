import { CELL_STATE } from '../constants/game';
import { updateCell } from './board';
import { isMine } from './checks';

export function toggleFlag(board, row, col) {
  return updateCell(board, row, col, (cell) => ({
    ...cell,
    state:
      cell.state === CELL_STATE.FLAGGED
        ? CELL_STATE.CLOSED
        : CELL_STATE.FLAGGED,
  }));
}

export function flagAllMines(board) {
  return board.map((boardRow) =>
    boardRow.map((cell) =>
      isMine(cell) ? { ...cell, state: CELL_STATE.FLAGGED } : cell,
    ),
  );
}
