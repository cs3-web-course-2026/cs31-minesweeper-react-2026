import { CELL_STATE, CELL_TYPE, GAME_STATUS } from '../constants/game';

export function isInBounds(board, row, col) {
  return row >= 0 && row < board.length && col >= 0 && col < board[row].length;
}

export function isGameOver(status) {
  return status !== GAME_STATUS.PROCESS;
}

export function hasOpenedAllSafeCells(board) {
  return board
    .flat()
    .every(
      (cell) =>
        cell.type === CELL_TYPE.MINE || cell.state === CELL_STATE.OPENED,
    );
}

export function countFlags(board) {
  return board.flat().filter((cell) => cell.state === CELL_STATE.FLAGGED)
    .length;
}

export function countRemainingFlags(board, minesCount) {
  return minesCount - countFlags(board);
}
