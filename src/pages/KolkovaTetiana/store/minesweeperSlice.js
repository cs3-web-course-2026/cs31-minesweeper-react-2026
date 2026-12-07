import {
  GAME_CONFIG,
  generateField,
  revealEmptyCells,
  revealAllMines,
  checkWinCondition,
} from '../utils/gameLogic';

export const createInitialState = () => ({
  board: generateField(GAME_CONFIG.rows, GAME_CONFIG.cols, GAME_CONFIG.minesCount),
  status: 'process', // 'process' | 'win' | 'lose'
  gameTime: 0,
  isTimerRunning: false,
  explodedCell: null,
  minesCount: GAME_CONFIG.minesCount,
});

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

export const restartGame = () => ({ type: 'RESTART_GAME' });
export const tickTimer = () => ({ type: 'TICK_TIMER' });
export const openCell = (payload) => ({ type: 'OPEN_CELL', payload });
export const toggleFlag = (payload) => ({ type: 'TOGGLE_FLAG', payload });

export function minesweeperReducer(state, action) {
  switch (action.type) {
    case 'RESTART_GAME':
      return createInitialState();

    case 'TICK_TIMER':
      if (!state.isTimerRunning || state.status !== 'process') return state;
      return { ...state, gameTime: state.gameTime + 1 };

    case 'OPEN_CELL': {
      const { row, col } = action.payload;
      if (state.status !== 'process') return state;

      const cell = state.board[row][col];
      if (cell.state === 'opened' || cell.state === 'flagged') return state;

      const nextBoard = cloneBoard(state.board);

      if (cell.type === 'mine') {
        nextBoard[row][col].state = 'opened';
        revealAllMines(nextBoard);
        return {
          ...state,
          board: nextBoard,
          explodedCell: { row, col },
          status: 'lose',
          isTimerRunning: false,
        };
      }

      revealEmptyCells(nextBoard, row, col);
      const isWin = checkWinCondition(nextBoard);

      return {
        ...state,
        board: nextBoard,
        status: isWin ? 'win' : 'process',
        isTimerRunning: !isWin,
      };
    }

    case 'TOGGLE_FLAG': {
      const { row, col } = action.payload;
      if (state.status !== 'process') return state;

      const cell = state.board[row][col];
      if (cell.state === 'opened') return state;

      const nextBoard = cloneBoard(state.board);
      nextBoard[row][col].state =
        cell.state === 'closed' ? 'flagged' : 'closed';

      return {
        ...state,
        board: nextBoard,
        isTimerRunning: true,
      };
    }

    default:
      return state;
  }
}

// Селекторы
export const selectGameStatus = (state) => state.status;
export const selectGameTime = (state) => state.gameTime;
export const selectIsTimerRunning = (state) => state.isTimerRunning;
export const selectBoardDimensions = (state) => ({
  rows: state.board.length,
  cols: state.board[0]?.length || 0,
});
export const selectCell = (row, col) => (state) => state.board[row][col];
export const selectIsCellExploded = (row, col) => (state) =>
  state.explodedCell?.row === row && state.explodedCell?.col === col;
export const selectRemainingFlags = (state) => {
  const flaggedCount = state.board.reduce(
    (sum, row) => sum + row.filter((cell) => cell.state === 'flagged').length,
    0
  );
  return state.minesCount - flaggedCount;
};