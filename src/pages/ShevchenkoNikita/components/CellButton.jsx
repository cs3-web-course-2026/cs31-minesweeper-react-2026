import { memo } from 'react';

import { CELL_STATE } from '../constants/game';
import flagImage from '../assets/images/flag.png';
import mineImage from '../assets/images/mine.png';
import styles from './CellButton.module.css';

function getCellDescription(cell, row, col) {
  if (cell.state === CELL_STATE.FLAGGED) {
    return `Row ${row + 1}, column ${col + 1}, flagged`;
  }
  if (cell.state === CELL_STATE.CLOSED) {
    return `Row ${row + 1}, column ${col + 1}, closed`;
  }
  if (cell.type === 'mine') {
    return `Row ${row + 1}, column ${col + 1}, mine`;
  }
  return `Row ${row + 1}, column ${col + 1}, open, ${cell.neighborMines} adjacent mines`;
}

function CellButton({ cell, row, col, isExploded, onReveal, onFlag }) {
  const isOpen = cell.state === CELL_STATE.OPEN;
  const isFlagged = cell.state === CELL_STATE.FLAGGED;
  const cellClassName = [
    styles.cell,
    isOpen ? styles.open : styles.closed,
    isOpen && cell.type === 'mine' ? styles.mine : '',
    isOpen && cell.type !== 'mine' && cell.neighborMines > 0
      ? styles[`number${cell.neighborMines}`]
      : '',
    isExploded ? styles.exploded : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleKeyDown = (event) => {
    const isPlainFlagKey =
      event.key.toLowerCase() === 'f' &&
      !event.repeat &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey;

    if (isPlainFlagKey) {
      event.preventDefault();
      onFlag(row, col);
    }
  };

  return (
    <button
      type="button"
      className={cellClassName}
      aria-label={getCellDescription(cell, row, col)}
      onClick={() => onReveal(row, col)}
      onContextMenu={(event) => {
        event.preventDefault();
        onFlag(row, col);
      }}
      onKeyDown={handleKeyDown}
    >
      {isFlagged && <img src={flagImage} alt="Flag" />}
      {isOpen && cell.type === 'mine' && <img src={mineImage} alt="Mine" />}
      {isOpen && cell.type !== 'mine' && cell.neighborMines > 0
        ? cell.neighborMines
        : null}
    </button>
  );
}

export default memo(CellButton);
