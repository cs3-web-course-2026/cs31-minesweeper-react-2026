import {
  CELL_STATE,
  CELL_TYPE,
  NEIGHBOUR_OFFSETS,
} from '../constants/game';

function createSeededRandom(seed) {
  let currentSeed = seed >>> 0;

  return () => {
    currentSeed = (currentSeed + 0x6d2b79f5) >>> 0;
    let randomValue = currentSeed;
    randomValue = Math.imul(
      randomValue ^ (randomValue >>> 15),
      randomValue | 1,
    );
    randomValue ^=
      randomValue +
      Math.imul(randomValue ^ (randomValue >>> 7), randomValue | 61);

    return ((randomValue ^ (randomValue >>> 14)) >>> 0) / 4294967296;
  };
}

export function createBoard(rows, cols) {
  return Array.from({ length: rows }, (unusedRowValue, row) =>
    Array.from({ length: cols }, (unusedColValue, col) => ({
      row,
      col,
      type: CELL_TYPE.EMPTY,
      state: CELL_STATE.CLOSED,
      neighborMines: 0,
    })),
  );
}

export function isInBounds(board, row, col) {
  return row >= 0 && row < board.length && col >= 0 && col < board[0].length;
}

export function getNeighbourPositions(board, row, col) {
  return NEIGHBOUR_OFFSETS.map(([directionalRow, directionalCol]) => ({
    row: row + directionalRow,
    col: col + directionalCol,
  })).filter((position) => isInBounds(board, position.row, position.col));
}

export function placeMines(board, mineCount, safeRow, safeCol, mineSeed) {
  const candidates = [];

  for (let row = 0; row < board.length; row += 1) {
    for (let col = 0; col < board[row].length; col += 1) {
      if (row !== safeRow || col !== safeCol) {
        candidates.push({ row, col });
      }
    }
  }

  const random = createSeededRandom(mineSeed);

  for (let index = candidates.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [candidates[index], candidates[swapIndex]] = [
      candidates[swapIndex],
      candidates[index],
    ];
  }

  const minePositions = candidates.slice(0, mineCount);
  const boardWithMines = board.map((boardRow) =>
    boardRow.map((cell) => ({
      ...cell,
      type: minePositions.some(
        (position) => position.row === cell.row && position.col === cell.col,
      )
        ? CELL_TYPE.MINE
        : CELL_TYPE.EMPTY,
    })),
  );

  return boardWithMines.map((boardRow) =>
    boardRow.map((cell) => {
      if (cell.type === CELL_TYPE.MINE) {
        return cell;
      }

      const neighborMines = getNeighbourPositions(
        boardWithMines,
        cell.row,
        cell.col,
      ).filter(
        (position) =>
          boardWithMines[position.row][position.col].type === CELL_TYPE.MINE,
      ).length;

      return { ...cell, neighborMines };
    }),
  );
}
