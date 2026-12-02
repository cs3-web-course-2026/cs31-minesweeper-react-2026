import { useCallback, useReducer } from 'react';

import { GAME_ACTION, GAME_STATUS } from '../constants/game';
import { countFlags } from '../utils/checks';
import { useTimer } from './useTimer';
import { createInitialState, gameReducer } from './gameReducer';

export function useGameState() {
  const [state, dispatch] = useReducer(
    gameReducer,
    undefined,
    createInitialState,
  );

  const handleTick = useCallback(
    () => dispatch({ type: GAME_ACTION.TICK }),
    [],
  );
  useTimer(state.gameStatus === GAME_STATUS.PROCESS, handleTick);

  const handleRevealCell = useCallback((row, col) => {
    const mineSeed = crypto.getRandomValues(new Uint32Array(1))[0];
    dispatch({ type: GAME_ACTION.REVEAL, row, col, mineSeed });
  }, []);

  const handleToggleFlag = useCallback((row, col) => {
    dispatch({ type: GAME_ACTION.TOGGLE_FLAG, row, col });
  }, []);

  const handleRestart = useCallback(() => {
    dispatch({ type: GAME_ACTION.RESTART });
  }, []);

  return {
    board: state.board,
    gameStatus: state.gameStatus,
    elapsedSeconds: state.elapsedSeconds,
    minesRemaining: state.minesCount - countFlags(state.board),
    explodedMine: state.explodedMine,
    revealCell: handleRevealCell,
    toggleFlag: handleToggleFlag,
    restart: handleRestart,
  };
}
