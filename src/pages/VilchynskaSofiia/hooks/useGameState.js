import { useCallback, useReducer } from 'react';

import { GAME_ACTION, GAME_CONFIG, GAME_STATUS } from '../constants/game';
import { createBoard } from '../utils/board';
import { countRemainingFlags } from '../utils/checks';

import { createInitialState, gameReducer } from './gameReducer';
import { useTimer } from './useTimer';

export function useGameState(config = GAME_CONFIG) {
  const [state, dispatch] = useReducer(gameReducer, config, createInitialState);

  const isTimerRunning =
    state.hasStarted && state.status === GAME_STATUS.PROCESS;

  const handleTick = useCallback(
    (elapsedSeconds) => dispatch({ type: GAME_ACTION.TICK, elapsedSeconds }),
    [],
  );

  useTimer(isTimerRunning, handleTick);

  const revealCellAt = useCallback(
    (row, col) => dispatch({ type: GAME_ACTION.REVEAL_CELL, row, col }),
    [],
  );

  const toggleFlagAt = useCallback(
    (row, col) => dispatch({ type: GAME_ACTION.TOGGLE_FLAG, row, col }),
    [],
  );

  const restart = useCallback(() => {
    const { rows, cols, minesCount } = config;

    dispatch({
      type: GAME_ACTION.RESTART,
      board: createBoard(rows, cols, minesCount),
    });
  }, [config]);

  return {
    board: state.board,
    status: state.status,
    elapsedSeconds: state.elapsedSeconds,
    flagsLeft: countRemainingFlags(state.board, state.config.minesCount),
    revealCellAt,
    toggleFlagAt,
    restart,
  };
}
