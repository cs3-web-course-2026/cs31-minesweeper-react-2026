import {
  CELL_DESCRIPTION,
  CELL_STATE,
  CELL_TYPE,
  CELL_VIEW,
} from '../constants/game';

function getCellVariant(cell, isGameOver) {
  const isMine = cell.type === CELL_TYPE.MINE;

  if (cell.state === CELL_STATE.FLAGGED) {
    if (!isGameOver) {
      return CELL_VIEW.FLAGGED;
    }

    return isMine ? CELL_VIEW.FLAGGED_MINE : CELL_VIEW.WRONG_FLAG;
  }

  if (cell.state === CELL_STATE.OPENED) {
    if (isMine) {
      return CELL_VIEW.EXPLODED;
    }

    return cell.neighborMines === 0 ? CELL_VIEW.EMPTY : CELL_VIEW.NUMBER;
  }

  return isGameOver && isMine ? CELL_VIEW.MINE : CELL_VIEW.CLOSED;
}

export function getCellView(cell, isGameOver) {
  const variant = getCellVariant(cell, isGameOver);

  if (variant === CELL_VIEW.NUMBER) {
    return {
      variant,
      text: String(cell.neighborMines),
      description: `${CELL_DESCRIPTION[variant]}: ${cell.neighborMines}`,
    };
  }

  return { variant, text: '', description: CELL_DESCRIPTION[variant] };
}
