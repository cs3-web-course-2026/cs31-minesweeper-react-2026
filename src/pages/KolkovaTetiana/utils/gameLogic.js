export const GAME_CONFIG = {
  rows: 10,
  cols: 10,
  minesCount: 15,
};

export function isValidCoord(row, col, rows = GAME_CONFIG.rows, cols = GAME_CONFIG.cols) {
  return row >= 0 && row < rows && col >= 0 && col < cols;
}

export function getNeighbors(row, col, rows = GAME_CONFIG.rows, cols = GAME_CONFIG.cols) {
  const neighbors = [];
  for (let dRow = -1; dRow <= 1; dRow++) {
    for (let dCol = -1; dCol <= 1; dCol++) {
      if (dRow === 0 && dCol === 0) continue;
      const nRow = row + dRow;
      const nCol = col + dCol;
      if (isValidCoord(nRow, nCol, rows, cols)) {
        neighbors.push({ row: nRow, col: nCol });
      }
    }
  }
  return neighbors;
}

export function generateField(
  rows = GAME_CONFIG.rows,
  cols = GAME_CONFIG.cols,
  minesCount = GAME_CONFIG.minesCount
) {
  const field = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ({
      type: 'empty',
      neighborMines: 0,
      state: 'closed',
    }))
  );

  let placedMines = 0;
  const maxMines = Math.min(minesCount, rows * cols);

  while (placedMines < maxMines) {
    const randomRow = Math.floor(Math.random() * rows);
    const randomCol = Math.floor(Math.random() * cols);

    if (field[randomRow][randomCol].type !== 'mine') {
      field[randomRow][randomCol].type = 'mine';
      placedMines++;
    }
  }

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (field[row][col].type === 'mine') continue;

      const neighbors = getNeighbors(row, col, rows, cols);
      field[row][col].neighborMines = neighbors.reduce(
        (count, { row: nRow, col: nCol }) =>
          count + (field[nRow][nCol].type === 'mine' ? 1 : 0),
        0
      );
    }
  }

  return field;
}

export function revealEmptyCells(board, startRow, startCol) {
  const rows = board.length;
  const cols = board[0].length;

  function openRecursive(row, col) {
    if (!isValidCoord(row, col, rows, cols)) return;

    const cell = board[row][col];
    if (cell.state === 'opened' || cell.state === 'flagged') return;

    cell.state = 'opened';

    if (cell.neighborMines === 0 && cell.type === 'empty') {
      const neighbors = getNeighbors(row, col, rows, cols);
      for (const { row: nRow, col: nCol } of neighbors) {
        openRecursive(nRow, nCol);
      }
    }
  }

  openRecursive(startRow, startCol);
}

export function revealAllMines(board) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      if (board[row][col].type === 'mine' && board[row][col].state !== 'flagged') {
        board[row][col].state = 'opened';
      }
    }
  }
}

export function checkWinCondition(board) {
  for (let row = 0; row < board.length; row++) {
    for (let col = 0; col < board[0].length; col++) {
      const cell = board[row][col];
      if (cell.type === 'empty' && cell.state !== 'opened') {
        return false;
      }
    }
  }
  return true;
}