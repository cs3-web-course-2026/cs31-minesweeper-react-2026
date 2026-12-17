import { useReducer, useEffect, useCallback } from 'react';
import {
  CELL_TYPE,
  CELL_STATE,
  GAME_STATUS,
  BOARD_CONFIG,
  TICK_INTERVAL_MS,
} from '../constants/game';
import {
  createEmptyBoard,
  generateField,
  revealCellRecursively,
  checkWinCondition,
  setCellState,
} from '../utils/gameLogic';

const ACTION = {
  START: 'START',
  STOP: 'STOP',
  TICK: 'TICK',
  OPEN_CELL: 'OPEN_CELL',
  TOGGLE_FLAG: 'TOGGLE_FLAG',
};

function createInitialState({
  rows,
  cols,
  flagsRemaining,
  gameStatus = GAME_STATUS.STOP,
}) {
  return {
    board: createEmptyBoard(rows, cols),
    gameStatus,
    seconds: 0,
    flagsRemaining,
    isFirstClick: true,
    explodedCoordinates: null,
  };
}

function minesweeperReducer(state, action) {
  switch (action.type) {
    case ACTION.START:
      return createInitialState({
        rows: action.rows,
        cols: action.cols,
        flagsRemaining: action.minesCount,
        gameStatus: GAME_STATUS.PROCESS,
      });

    case ACTION.STOP:
      return createInitialState({
        rows: action.rows,
        cols: action.cols,
        flagsRemaining: 0,
        gameStatus: GAME_STATUS.STOP,
      });

    case ACTION.TICK:
      if (state.gameStatus !== GAME_STATUS.PROCESS) {
        return state;
      }

      return { ...state, seconds: state.seconds + 1 };

    case ACTION.OPEN_CELL: {
      if (state.gameStatus !== GAME_STATUS.PROCESS) {
        return state;
      }

      const { row, col, rows, cols, minesCount } = action;
      const initialTargetCell = state.board[row][col];

      if (
        initialTargetCell.state === CELL_STATE.OPENED ||
        initialTargetCell.state === CELL_STATE.FLAGGED
      ) {
        return state;
      }

      let currentBoard = state.board;

      if (state.isFirstClick) {
        const generatedBoard = generateField(rows, cols, minesCount, row, col);
        currentBoard = generatedBoard.map((rowCells, rIndex) =>
          rowCells.map((cell, cIndex) =>
            state.board[rIndex][cIndex].state === CELL_STATE.FLAGGED
              ? { ...cell, state: CELL_STATE.FLAGGED }
              : cell,
          ),
        );
      }

      if (currentBoard[row][col].type === CELL_TYPE.MINE) {
        return {
          ...state,
          board: currentBoard,
          isFirstClick: false,
          gameStatus: GAME_STATUS.LOSE,
          explodedCoordinates: { row, col },
        };
      }

      const updatedBoard = revealCellRecursively(
        currentBoard,
        row,
        col,
        rows,
        cols,
      );
      const hasWon = checkWinCondition(updatedBoard, rows, cols);

      return {
        ...state,
        board: updatedBoard,
        isFirstClick: false,
        gameStatus: hasWon ? GAME_STATUS.WIN : state.gameStatus,
      };
    }

    case ACTION.TOGGLE_FLAG: {
      if (state.gameStatus !== GAME_STATUS.PROCESS) {
        return state;
      }

      const { row, col } = action;
      const targetCell = state.board[row][col];

      if (targetCell.state === CELL_STATE.OPENED) {
        return state;
      }

      if (targetCell.state === CELL_STATE.FLAGGED) {
        return {
          ...state,
          board: setCellState(state.board, row, col, CELL_STATE.CLOSED),
          flagsRemaining: state.flagsRemaining + 1,
        };
      }

      if (state.flagsRemaining <= 0) {
        return state;
      }

      return {
        ...state,
        board: setCellState(state.board, row, col, CELL_STATE.FLAGGED),
        flagsRemaining: state.flagsRemaining - 1,
      };
    }

    default:
      return state;
  }
}

export function useMinesweeper(
  rows = BOARD_CONFIG.DEFAULT_ROWS,
  cols = BOARD_CONFIG.DEFAULT_COLS,
  minesCount = BOARD_CONFIG.DEFAULT_MINES,
) {
  const [state, dispatch] = useReducer(
    minesweeperReducer,
    { rows, cols, flagsRemaining: minesCount },
    createInitialState,
  );

  useEffect(() => {
    if (state.gameStatus !== GAME_STATUS.PROCESS) {
      return undefined;
    }

    const timerId = setInterval(() => {
      dispatch({ type: ACTION.TICK });
    }, TICK_INTERVAL_MS);

    return () => {
      clearInterval(timerId);
    };
  }, [state.gameStatus]);

  const startGame = useCallback(() => {
    dispatch({ type: ACTION.START, rows, cols, minesCount });
  }, [rows, cols, minesCount]);

  const stopGame = useCallback(() => {
    dispatch({ type: ACTION.STOP, rows, cols });
  }, [rows, cols]);

  const openCell = useCallback(
    (row, col) => {
      dispatch({ type: ACTION.OPEN_CELL, row, col, rows, cols, minesCount });
    },
    [rows, cols, minesCount],
  );

  const toggleFlag = useCallback((row, col) => {
    dispatch({ type: ACTION.TOGGLE_FLAG, row, col });
  }, []);

  return {
    board: state.board,
    gameStatus: state.gameStatus,
    seconds: state.seconds,
    flagsRemaining: state.flagsRemaining,
    explodedCoordinates: state.explodedCoordinates,
    rows,
    cols,
    minesCount,
    startGame,
    stopGame,
    openCell,
    toggleFlag,
  };
}
