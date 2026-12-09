import { CELL_STATE, CELL_SYMBOL, CELL_VIEW } from '../constants/game';
import { isMine } from './checks';

function describeNeighborMines(count) {
  return count === 1 ? '1 adjacent mine' : `${count} adjacent mines`;
}

export function getCellView(cell, isLost) {
  const isMineCell = isMine(cell);

  if (cell.state === CELL_STATE.OPENED && isMineCell) {
    return {
      variant: CELL_VIEW.EXPLODED_MINE,
      symbol: CELL_SYMBOL.EXPLOSION,
      label: 'exploded mine',
    };
  }

  if (cell.state === CELL_STATE.FLAGGED && isLost && !isMineCell) {
    return {
      variant: CELL_VIEW.WRONG_FLAG,
      symbol: CELL_SYMBOL.WRONG_FLAG,
      label: 'incorrectly flagged safe cell',
    };
  }

  if (cell.state === CELL_STATE.FLAGGED) {
    return {
      variant: CELL_VIEW.FLAGGED,
      symbol: CELL_SYMBOL.FLAG,
      label: 'flagged',
    };
  }

  if (cell.state === CELL_STATE.CLOSED && isLost && isMineCell) {
    return { variant: CELL_VIEW.MINE, symbol: CELL_SYMBOL.MINE, label: 'mine' };
  }

  if (cell.state === CELL_STATE.CLOSED) {
    return { variant: CELL_VIEW.CLOSED, symbol: '', label: 'closed' };
  }

  if (cell.neighborMines > 0) {
    return {
      variant: CELL_VIEW.NUMBER,
      symbol: String(cell.neighborMines),
      label: `opened, ${describeNeighborMines(cell.neighborMines)}`,
    };
  }

  return { variant: CELL_VIEW.EMPTY, symbol: '', label: 'opened, empty' };
}
