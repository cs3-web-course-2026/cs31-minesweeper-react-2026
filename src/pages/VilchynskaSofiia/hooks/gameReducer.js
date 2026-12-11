import {
  CELL_STATE,
  CELL_TYPE,
  GAME_ACTION,
  GAME_CONFIG,
  GAME_STATUS,
} from '../constants/game';
import { createBoard } from '../utils/board';
import {
  countRemainingFlags,
  hasOpenedAllSafeCells,
  isGameOver,
} from '../utils/checks';
import { flagAllMines, toggleFlag } from '../utils/flags';
import { revealCell } from '../utils/reveal';

function createGameState(board, config) {
  return {
    board,
    config,
    status: GAME_STATUS.PROCESS,
    hasStarted: false,
    elapsedSeconds: 0,
  };
}

export function createInitialState(config = GAME_CONFIG) {
  const { rows, cols, minesCount } = config;

  return createGameState(createBoard(rows, cols, minesCount), config);
}

function reduceRevealCell(state, row, col) {
  if (
    isGameOver(state.status) ||
    state.board[row][col].state !== CELL_STATE.CLOSED
  ) {
    return state;
  }

  const revealedBoard = revealCell(state.board, row, col);

  if (revealedBoard[row][col].type === CELL_TYPE.MINE) {
    return {
      ...state,
      board: revealedBoard,
      status: GAME_STATUS.LOSE,
      hasStarted: true,
    };
  }

  if (hasOpenedAllSafeCells(revealedBoard)) {
    return {
      ...state,
      board: flagAllMines(revealedBoard),
      status: GAME_STATUS.WIN,
      hasStarted: true,
    };
  }

  return { ...state, board: revealedBoard, hasStarted: true };
}

function reduceToggleFlag(state, row, col) {
  if (isGameOver(state.status)) {
    return state;
  }

  const isPlacingFlag = state.board[row][col].state === CELL_STATE.CLOSED;
  const hasNoFlagsLeft =
    countRemainingFlags(state.board, state.config.minesCount) <= 0;

  if (isPlacingFlag && hasNoFlagsLeft) {
    return state;
  }

  const nextBoard = toggleFlag(state.board, row, col);

  return nextBoard === state.board ? state : { ...state, board: nextBoard };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case GAME_ACTION.REVEAL_CELL:
      return reduceRevealCell(state, action.row, action.col);
    case GAME_ACTION.TOGGLE_FLAG:
      return reduceToggleFlag(state, action.row, action.col);
    case GAME_ACTION.TICK:
      return action.elapsedSeconds === state.elapsedSeconds
        ? state
        : { ...state, elapsedSeconds: action.elapsedSeconds };
    case GAME_ACTION.RESTART:
      return createGameState(action.board, state.config);
    default:
      return state;
  }
}
