import { CELL_STATE, CELL_TYPE } from '../constants/game';

export function countFlags(board) {
  return board.flat().filter((cell) => cell.state === CELL_STATE.FLAGGED)
    .length;
}

export function hasPlacedMines(board) {
  return board.flat().some((cell) => cell.type === CELL_TYPE.MINE);
}

export function checkWinCondition(board) {
  return board
    .flat()
    .every((cell) => cell.type === CELL_TYPE.MINE || cell.state === CELL_STATE.OPEN);
}
