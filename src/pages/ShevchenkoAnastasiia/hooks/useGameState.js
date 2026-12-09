import { useCallback, useReducer } from 'react';

import {
  CELL_CONTENT,
  CELL_STATE,
  DEFAULT_DIFFICULTY,
  DIFFICULTY_CONFIG,
  GAME_ACTION,
  GAME_STATUS,
  MAX_TIMER_SECONDS,
  MS_PER_SECOND,
} from '../constants/game';
import { populateBoard, createBoard } from '../utils/board';
import { recordBestTime } from '../utils/bestTimes';
import { checkWinCondition, countFlags, isGameOver } from '../utils/checks';
import { toggleFlag } from '../utils/flags';
import { createSeededRandom } from '../utils/random';
import { revealCell } from '../utils/reveal';
import { loadBestTimes, usePersistBestTimes } from './useBestTimes';

const SEED_RANGE = 2 ** 32;

function createInitialState(difficulty, bestTimes) {
  const { rows, cols, minesCount } = DIFFICULTY_CONFIG[difficulty];

  return {
    difficulty,
    minesCount,
    board: createBoard(rows, cols),
    status: GAME_STATUS.IDLE,
    startedAt: null,
    elapsedSeconds: 0,
    bestTimes,
  };
}

function resolveStatus(board, row, col) {
  if (board[row][col].content === CELL_CONTENT.MINE) {
    return GAME_STATUS.LOST;
  }

  return checkWinCondition(board) ? GAME_STATUS.WON : GAME_STATUS.PLAYING;
}

function calcElapsedSeconds(startedAt, now) {
  return Math.max(Math.floor((now - startedAt) / MS_PER_SECOND), 0);
}

function handleRevealCell(state, { row, col, now, seed }) {
  if (
    isGameOver(state.status) ||
    state.board[row][col].state !== CELL_STATE.CLOSED
  ) {
    return state;
  }

  const isFirstReveal = state.status === GAME_STATUS.IDLE;
  const preparedBoard = isFirstReveal
    ? populateBoard(
        state.board,
        state.minesCount,
        row,
        col,
        createSeededRandom(seed),
      )
    : state.board;
  const revealedBoard = revealCell(preparedBoard, row, col);

  const status = resolveStatus(revealedBoard, row, col);
  const startedAt = isFirstReveal ? now : state.startedAt;
  const isFinished = status !== GAME_STATUS.PLAYING;
  const completionSeconds = isFinished ? calcElapsedSeconds(startedAt, now) : 0;
  const elapsedSeconds = isFinished
    ? Math.min(completionSeconds, MAX_TIMER_SECONDS)
    : state.elapsedSeconds;
  const bestTimes =
    status === GAME_STATUS.WON
      ? recordBestTime(state.bestTimes, state.difficulty, completionSeconds)
      : state.bestTimes;

  return {
    ...state,
    board: revealedBoard,
    status,
    startedAt,
    elapsedSeconds,
    bestTimes,
  };
}

function handleToggleFlag(state, { row, col }) {
  if (isGameOver(state.status)) {
    return state;
  }

  const board = toggleFlag(state.board, row, col, state.minesCount);

  return board === state.board ? state : { ...state, board };
}

function handleSetElapsed(state, { seconds }) {
  const elapsedSeconds = Math.min(seconds, MAX_TIMER_SECONDS);

  if (
    state.status !== GAME_STATUS.PLAYING ||
    elapsedSeconds === state.elapsedSeconds
  ) {
    return state;
  }

  return { ...state, elapsedSeconds };
}

function handleSyncBestTimes(state, { bestTimes }) {
  return bestTimes === state.bestTimes ? state : { ...state, bestTimes };
}

function gameReducer(state, action) {
  switch (action.type) {
    case GAME_ACTION.SYNC_BEST_TIMES:
      return handleSyncBestTimes(state, action);
    case GAME_ACTION.REVEAL_CELL:
      return handleRevealCell(state, action);
    case GAME_ACTION.TOGGLE_FLAG:
      return handleToggleFlag(state, action);
    case GAME_ACTION.SET_ELAPSED:
      return handleSetElapsed(state, action);
    case GAME_ACTION.RESTART:
      return createInitialState(state.difficulty, state.bestTimes);
    case GAME_ACTION.CHANGE_DIFFICULTY:
      return createInitialState(action.difficulty, state.bestTimes);
    default:
      return state;
  }
}

export function useGameState() {
  const [state, dispatch] = useReducer(
    gameReducer,
    DEFAULT_DIFFICULTY,
    (difficulty) => createInitialState(difficulty, loadBestTimes()),
  );

  const syncBestTimes = useCallback(
    (bestTimes) => dispatch({ type: GAME_ACTION.SYNC_BEST_TIMES, bestTimes }),
    [],
  );

  usePersistBestTimes(state.bestTimes, syncBestTimes);

  const openCell = useCallback(
    (row, col) =>
      dispatch({
        type: GAME_ACTION.REVEAL_CELL,
        row,
        col,
        now: Date.now(),
        seed: Math.floor(Math.random() * SEED_RANGE),
      }),
    [],
  );
  const toggleCellFlag = useCallback(
    (row, col) => dispatch({ type: GAME_ACTION.TOGGLE_FLAG, row, col }),
    [],
  );
  const updateElapsed = useCallback(
    (seconds) => dispatch({ type: GAME_ACTION.SET_ELAPSED, seconds }),
    [],
  );
  const restart = useCallback(
    () => dispatch({ type: GAME_ACTION.RESTART }),
    [],
  );
  const changeDifficulty = useCallback(
    (difficulty) =>
      dispatch({ type: GAME_ACTION.CHANGE_DIFFICULTY, difficulty }),
    [],
  );

  return {
    ...state,
    flagsLeft: state.minesCount - countFlags(state.board),
    bestTime: state.bestTimes[state.difficulty] ?? null,
    updateElapsed,
    openCell,
    toggleCellFlag,
    restart,
    changeDifficulty,
  };
}
