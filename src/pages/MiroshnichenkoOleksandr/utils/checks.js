import { CELL_STATE, CELL_TYPE, GAME_STATUS } from '../constants/game';

export function isMine(cell) {
  return cell.type === CELL_TYPE.MINE;
}

function countCells(board, predicate) {
  return board.flat().filter(predicate).length;
}

export function getFlagsLeft(board) {
  const minesCount = countCells(board, isMine);
  const flagsCount = countCells(
    board,
    (cell) => cell.state === CELL_STATE.FLAGGED,
  );

  return minesCount - flagsCount;
}

export function isWin(board) {
  return board
    .flat()
    .every((cell) => isMine(cell) || cell.state === CELL_STATE.OPENED);
}

export function isGameOver(gameStatus) {
  return gameStatus === GAME_STATUS.WON || gameStatus === GAME_STATUS.LOST;
}
