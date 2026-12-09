import { useCallback, useReducer } from 'react';

import { GAME_ACTION, GAME_CONFIG, GAME_STATUS } from '../constants/game';
import { createBoard } from '../utils/board';
import { getFlagsLeft } from '../utils/checks';
import { createInitialState, gameReducer } from './gameReducer';
import { useTimer } from './useTimer';

function createRandomBoard() {
  return createBoard(GAME_CONFIG, Math.random);
}

function createNewGame() {
  return createInitialState(createRandomBoard());
}

export function useMinesweeper() {
  const [state, dispatch] = useReducer(gameReducer, undefined, createNewGame);
  const { board, gameStatus, elapsedSeconds } = state;

  const openCellAt = useCallback((row, col) => {
    dispatch({ type: GAME_ACTION.OPEN_CELL, row, col });
  }, []);

  const toggleFlagAt = useCallback((row, col) => {
    dispatch({ type: GAME_ACTION.TOGGLE_FLAG, row, col });
  }, []);

  // The new board is built here, not in the reducer, so the reducer stays pure.
  const restartGame = useCallback(() => {
    dispatch({ type: GAME_ACTION.RESTART, board: createRandomBoard() });
  }, []);

  const tick = useCallback(() => {
    dispatch({ type: GAME_ACTION.TICK });
  }, []);

  useTimer(gameStatus === GAME_STATUS.PLAYING, tick);

  return {
    board,
    gameStatus,
    elapsedSeconds,
    flagsLeft: getFlagsLeft(board),
    openCellAt,
    toggleFlagAt,
    restartGame,
  };
}
