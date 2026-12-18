import { CELL_VIEW, FLAG_KEY_CODE } from '../constants/game';
import { getCellView } from '../utils/cellView';

import styles from './CellButton.module.css';

const VARIANT_CLASS_NAMES = {
  [CELL_VIEW.CLOSED]: [styles.closed],
  [CELL_VIEW.FLAGGED]: [styles.flagged],
  [CELL_VIEW.FLAGGED_MINE]: [styles.flagged, styles.mine],
  [CELL_VIEW.WRONG_FLAG]: [styles.flagged, styles.wrongFlag],
  [CELL_VIEW.MINE]: [styles.mine],
  [CELL_VIEW.EXPLODED]: [styles.mine, styles.exploded],
  [CELL_VIEW.EMPTY]: [styles.opened],
  [CELL_VIEW.NUMBER]: [styles.opened],
};

const NUMBER_CLASS_NAMES = {
  1: styles.number1,
  2: styles.number2,
  3: styles.number3,
  4: styles.number4,
  5: styles.number5,
  6: styles.number6,
  7: styles.number7,
  8: styles.number8,
};

function getCellClassName(cell, variant, isGameOver) {
  return [
    styles.cell,
    ...VARIANT_CLASS_NAMES[variant],
    variant === CELL_VIEW.NUMBER ? NUMBER_CLASS_NAMES[cell.neighborMines] : '',
    isGameOver ? styles.locked : '',
  ]
    .filter(Boolean)
    .join(' ');
}

function CellButton({ cell, row, col, isGameOver, onReveal, onFlag }) {
  const { variant, text, description } = getCellView(cell, isGameOver);

  const handleClick = () => onReveal(row, col);

  const handleContextMenu = (event) => {
    event.preventDefault();
    onFlag(row, col);
  };

  const handleKeyDown = (event) => {
    if (event.code !== FLAG_KEY_CODE || event.repeat) {
      return;
    }

    onFlag(row, col);
  };

  return (
    <button
      type="button"
      className={getCellClassName(cell, variant, isGameOver)}
      aria-label={`Рядок ${row + 1}, стовпець ${col + 1}: ${description}`}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
    >
      {text}
    </button>
  );
}

export default CellButton;
