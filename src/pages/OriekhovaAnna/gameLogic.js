export const DEFAULT_ROWS = 9;
export const DEFAULT_COLS = 9;
export const DEFAULT_MINES_COUNT = 10;
export const TIMER_INTERVAL_MS = 1000;
const SECONDS_PER_MINUTE = 60;
const PAD_LENGTH = 2;
const ASCII_UPPERCASE_A = 65;

export const CELL_TYPE = {
  EMPTY: 'empty',
  MINE: 'mine',
};

export const CELL_STATE = {
  CLOSED: 'closed',
  OPENED: 'opened',
  FLAGGED: 'flagged',
};

export const GAME_STATUS = {
  PROCESS: 'process',
  WIN: 'win',
  LOSE: 'lose',
};

const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export function isInBounds(board, row, col) {
  return row >= 0 && row < board.length && col >= 0 && col < board[0].length;
}

function createEmptyCell() {
  return {
    type: CELL_TYPE.EMPTY,
    neighborMines: 0,
    state: CELL_STATE.CLOSED,
  };
}

export function countNeighbourMines(board) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[row].length; col++) {
      if (board[row][col].type === CELL_TYPE.MINE) {
        continue;
      }

      let mineCount = 0;

      for (const [deltaRow, deltaCol] of DIRECTIONS) {
        const neighbourRow = row + deltaRow;
        const neighbourCol = col + deltaCol;

        if (
          isInBounds(board, neighbourRow, neighbourCol) &&
          board[neighbourRow][neighbourCol].type === CELL_TYPE.MINE
        ) {
          mineCount++;
        }
      }

      board[row][col].neighborMines = mineCount;
    }
  }
}

export function generateField(rows, cols, minesCount) {
  const board = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => createEmptyCell()),
  );

  const maxMines = Math.min(minesCount, rows * cols);
  let placedMines = 0;

  while (placedMines < maxMines) {
    const randomRow = Math.floor(Math.random() * rows);
    const randomCol = Math.floor(Math.random() * cols);

    if (board[randomRow][randomCol].type !== CELL_TYPE.MINE) {
      board[randomRow][randomCol].type = CELL_TYPE.MINE;
      placedMines++;
    }
  }

  countNeighbourMines(board);

  return board;
}

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => ({ ...cell })));
}

function revealEmptyArea(board, row, col) {
  if (!isInBounds(board, row, col)) {
    return;
  }

  const cell = board[row][col];

  if (cell.state === CELL_STATE.OPENED || cell.state === CELL_STATE.FLAGGED) {
    return;
  }

  cell.state = CELL_STATE.OPENED;

  if (cell.neighborMines === 0) {
    for (const [deltaRow, deltaCol] of DIRECTIONS) {
      revealEmptyArea(board, row + deltaRow, col + deltaCol);
    }
  }
}

function revealAllMines(board) {
  for (const row of board) {
    for (const cell of row) {
      if (cell.type === CELL_TYPE.MINE && cell.state !== CELL_STATE.FLAGGED) {
        cell.state = CELL_STATE.OPENED;
      }
    }
  }
}

export function areAllSafeCellsOpened(board) {
  for (const row of board) {
    for (const cell of row) {
      if (cell.type === CELL_TYPE.EMPTY && cell.state !== CELL_STATE.OPENED) {
        return false;
      }
    }
  }

  return true;
}

export function openCell(board, row, col, currentStatus) {
  if (currentStatus !== GAME_STATUS.PROCESS || !isInBounds(board, row, col)) {
    return { board, status: currentStatus, triggeredCell: null, changed: false };
  }

  const target = board[row][col];

  if (target.state === CELL_STATE.OPENED || target.state === CELL_STATE.FLAGGED) {
    return { board, status: currentStatus, triggeredCell: null, changed: false };
  }

  const nextBoard = cloneBoard(board);
  const nextCell = nextBoard[row][col];

  if (nextCell.type === CELL_TYPE.MINE) {
    nextCell.state = CELL_STATE.OPENED;
    revealAllMines(nextBoard);

    return {
      board: nextBoard,
      status: GAME_STATUS.LOSE,
      triggeredCell: { row, col },
      changed: true,
    };
  }

  revealEmptyArea(nextBoard, row, col);

  const nextStatus = areAllSafeCellsOpened(nextBoard)
    ? GAME_STATUS.WIN
    : GAME_STATUS.PROCESS;

  return {
    board: nextBoard,
    status: nextStatus,
    triggeredCell: null,
    changed: true,
  };
}

export function toggleFlag(board, row, col, currentStatus) {
  if (currentStatus !== GAME_STATUS.PROCESS || !isInBounds(board, row, col)) {
    return { board, changed: false };
  }

  const target = board[row][col];

  if (target.state === CELL_STATE.OPENED) {
    return { board, changed: false };
  }

  const nextBoard = cloneBoard(board);

  nextBoard[row][col].state =
    nextBoard[row][col].state === CELL_STATE.CLOSED
      ? CELL_STATE.FLAGGED
      : CELL_STATE.CLOSED;

  return { board: nextBoard, changed: true };
}

export function countFlaggedCells(board) {
  let flaggedCount = 0;

  for (const row of board) {
    for (const cell of row) {
      if (cell.state === CELL_STATE.FLAGGED) {
        flaggedCount++;
      }
    }
  }

  return flaggedCount;
}

export function formatTime(totalSeconds) {
  const minutes = String(Math.floor(totalSeconds / SECONDS_PER_MINUTE)).padStart(
    PAD_LENGTH,
    '0',
  );
  const seconds = String(totalSeconds % SECONDS_PER_MINUTE).padStart(
    PAD_LENGTH,
    '0',
  );

  return `${minutes}:${seconds}`;
}

export function formatSector(row, col) {
  return `${String.fromCharCode(ASCII_UPPERCASE_A + col)}${row + 1}`;
}
