import { CELL_STATE, GAME_ACTION, GAME_STATUS } from '../constants/game';
import { getFlagsLeft, isGameOver, isMine, isWin } from '../utils/checks';
import { flagAllMines, toggleFlag } from '../utils/flags';
import { openCell } from '../utils/reveal';

export function createInitialState(board) {
  return {
    board,
    gameStatus: GAME_STATUS.READY,
    elapsedSeconds: 0,
  };
}

function reduceOpenCell(state, row, col) {
  if (
    isGameOver(state.gameStatus) ||
    state.board[row][col].state !== CELL_STATE.CLOSED
  ) {
    return state;
  }

  const board = openCell(state.board, row, col);

  if (isMine(board[row][col])) {
    return { ...state, board, gameStatus: GAME_STATUS.LOST };
  }

  if (isWin(board)) {
    return {
      ...state,
      board: flagAllMines(board),
      gameStatus: GAME_STATUS.WON,
    };
  }

  return { ...state, board, gameStatus: GAME_STATUS.PLAYING };
}

function reduceToggleFlag(state, row, col) {
  const cell = state.board[row][col];
  const isOutOfFlags =
    cell.state === CELL_STATE.CLOSED && getFlagsLeft(state.board) === 0;

  if (
    isGameOver(state.gameStatus) ||
    cell.state === CELL_STATE.OPENED ||
    isOutOfFlags
  ) {
    return state;
  }

  return {
    ...state,
    board: toggleFlag(state.board, row, col),
    gameStatus: GAME_STATUS.PLAYING,
  };
}

function reduceTick(state) {
  if (state.gameStatus !== GAME_STATUS.PLAYING) {
    return state;
  }

  return { ...state, elapsedSeconds: state.elapsedSeconds + 1 };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case GAME_ACTION.OPEN_CELL:
      return reduceOpenCell(state, action.row, action.col);
    case GAME_ACTION.TOGGLE_FLAG:
      return reduceToggleFlag(state, action.row, action.col);
    case GAME_ACTION.TICK:
      return reduceTick(state);
    case GAME_ACTION.RESTART:
      return createInitialState(action.board);
    default:
      return state;
  }
}
