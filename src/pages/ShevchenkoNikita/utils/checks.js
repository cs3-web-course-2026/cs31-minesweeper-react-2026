import { CELL_STATE } from '../constants/game';

export function countFlags(board) {
  return board.flat().filter((cell) => cell.state === CELL_STATE.FLAGGED)
    .length;
}

export function hasPlacedMines(board) {
  return board.flat().some((cell) => cell.type === 'mine');
}

export function checkWinCondition(board) {
  return board
    .flat()
    .every((cell) => cell.type === 'mine' || cell.state === CELL_STATE.OPEN);
}
