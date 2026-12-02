import {
  BOARD_SIZE,
  GAME_ACTION,
  GAME_STATUS,
  MINES_COUNT,
  CELL_STATE,
  CELL_TYPE,
} from '../constants/game';
import { createBoard, placeMines } from '../utils/board';
import { checkWinCondition, countFlags, hasPlacedMines } from '../utils/checks';
import { revealAllMines, revealCell, toggleFlag } from '../utils/reveal';

export function createInitialState() {
  return {
    board: createBoard(BOARD_SIZE, BOARD_SIZE),
    gameStatus: GAME_STATUS.IDLE,
    elapsedSeconds: 0,
    minesCount: MINES_COUNT,
    explodedMine: null,
  };
}

export function gameReducer(state, action) {
  switch (action.type) {
    case GAME_ACTION.REVEAL: {
      if (
        state.gameStatus !== GAME_STATUS.IDLE &&
        state.gameStatus !== GAME_STATUS.PROCESS
      ) {
        return state;
      }

      const cell = state.board[action.row][action.col];
      if (cell.state !== CELL_STATE.CLOSED) {
        return state;
      }

      const preparedBoard = hasPlacedMines(state.board)
        ? state.board
        : placeMines(
            state.board,
            state.minesCount,
            action.row,
            action.col,
            action.mineSeed,
          );
      const revealedBoard = revealCell(preparedBoard, action.row, action.col);

      if (revealedBoard[action.row][action.col].type === CELL_TYPE.MINE) {
        return {
          ...state,
          board: revealAllMines(revealedBoard),
          gameStatus: GAME_STATUS.LOSE,
          explodedMine: { row: action.row, col: action.col },
        };
      }

      if (checkWinCondition(revealedBoard)) {
        return { ...state, board: revealedBoard, gameStatus: GAME_STATUS.WIN };
      }

      return {
        ...state,
        board: revealedBoard,
        gameStatus: GAME_STATUS.PROCESS,
      };
    }

    case GAME_ACTION.TOGGLE_FLAG: {
      if (
        state.gameStatus !== GAME_STATUS.IDLE &&
        state.gameStatus !== GAME_STATUS.PROCESS
      ) {
        return state;
      }

      const cell = state.board[action.row][action.col];
      if (cell.state === CELL_STATE.OPEN) {
        return state;
      }

      if (
        cell.state !== CELL_STATE.FLAGGED &&
        countFlags(state.board) >= state.minesCount
      ) {
        return state;
      }

      return {
        ...state,
        board: toggleFlag(state.board, action.row, action.col),
      };
    }

    case GAME_ACTION.TICK:
      if (state.gameStatus !== GAME_STATUS.PROCESS) {
        return state;
      }

      return {
        ...state,
        elapsedSeconds: Math.min(state.elapsedSeconds + 1, 999),
      };

    case GAME_ACTION.RESTART:
      return createInitialState();

    default:
      return state;
  }
}
