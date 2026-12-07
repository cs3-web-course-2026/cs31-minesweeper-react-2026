import { createSlice } from '@reduxjs/toolkit';
import {
  GAME_CONFIG,
  generateField,
  revealEmptyCells,
  revealAllMines,
  checkWinCondition,
} from '../utils/gameLogic';

const createInitialState = () => ({
  board: generateField(GAME_CONFIG.rows, GAME_CONFIG.cols, GAME_CONFIG.minesCount),
  status: 'process', // 'process' | 'win' | 'lose'
  gameTime: 0,
  isTimerRunning: false,
  explodedCell: null,
  minesCount: GAME_CONFIG.minesCount,
});

const minesweeperSlice = createSlice({
  name: 'minesweeper',
  initialState: createInitialState(),
  reducers: {
    restartGame: () => createInitialState(),

    tickTimer: (state) => {
      if (state.isTimerRunning && state.status === 'process') {
        state.gameTime += 1;
      }
    },

    openCell: (state, action) => {
      const { row, col } = action.payload;
      if (state.status !== 'process') return;

      const cell = state.board[row][col];
      if (cell.state === 'opened' || cell.state === 'flagged') return;

      if (!state.isTimerRunning) {
        state.isTimerRunning = true;
      }

      if (cell.type === 'mine') {
        cell.state = 'opened';
        revealAllMines(state.board);
        state.explodedCell = { row, col };
        state.status = 'lose';
        state.isTimerRunning = false;
        return;
      }

      revealEmptyCells(state.board, row, col);

      if (checkWinCondition(state.board)) {
        state.status = 'win';
        state.isTimerRunning = false;
      }
    },

    toggleFlag: (state, action) => {
      const { row, col } = action.payload;
      if (state.status !== 'process') return;

      const cell = state.board[row][col];
      if (cell.state === 'opened') return;

      if (!state.isTimerRunning) {
        state.isTimerRunning = true;
      }

      cell.state = cell.state === 'closed' ? 'flagged' : 'closed';
    },
  },
});

export const { restartGame, tickTimer, openCell, toggleFlag } = minesweeperSlice.actions;

export const selectGameStatus = (state) => state.minesweeper.status;
export const selectGameTime = (state) => state.minesweeper.gameTime;
export const selectIsTimerRunning = (state) => state.minesweeper.isTimerRunning;
export const selectBoardDimensions = (state) => ({
  rows: state.minesweeper.board.length,
  cols: state.minesweeper.board[0]?.length || 0,
});
export const selectCell = (row, col) => (state) => state.minesweeper.board[row][col];
export const selectIsCellExploded = (row, col) => (state) =>
  state.minesweeper.explodedCell?.row === row &&
  state.minesweeper.explodedCell?.col === col;
export const selectRemainingFlags = (state) => {
  const flaggedCount = state.minesweeper.board.reduce(
    (sum, row) => sum + row.filter((cell) => cell.state === 'flagged').length,
    0
  );
  return state.minesweeper.minesCount - flaggedCount;
};

export default minesweeperSlice.reducer;