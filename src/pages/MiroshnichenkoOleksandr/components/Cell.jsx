import { memo } from 'react';

import { CELL_VIEW, FLAG_KEY } from '../constants/game';
import { getCellView } from '../utils/cellView';

import styles from './Cell.module.css';

const VIEW_CLASS = {
  [CELL_VIEW.CLOSED]: styles.closed,
  [CELL_VIEW.FLAGGED]: styles.flagged,
  [CELL_VIEW.WRONG_FLAG]: styles.flagged,
  [CELL_VIEW.MINE]: styles.opened,
  [CELL_VIEW.EXPLODED_MINE]: styles.exploded,
  [CELL_VIEW.EMPTY]: styles.opened,
  [CELL_VIEW.NUMBER]: styles.opened,
};

function Cell({ cell, row, col, isLost, onOpen, onToggleFlag }) {
  const { variant, symbol, label } = getCellView(cell, isLost);
  const className = [
    styles.cell,
    VIEW_CLASS[variant],
    variant === CELL_VIEW.NUMBER && styles[`number${cell.neighborMines}`],
  ]
    .filter(Boolean)
    .join(' ');

  function handleClick() {
    onOpen(row, col);
  }

  function handleContextMenu(event) {
    event.preventDefault();
    onToggleFlag(row, col);
  }

  function handleKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    if (event.key.toLowerCase() === FLAG_KEY) {
      onToggleFlag(row, col);
    }
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={`Row ${row + 1}, column ${col + 1}, ${label}`}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
    >
      {symbol}
    </button>
  );
}

export default memo(Cell);
