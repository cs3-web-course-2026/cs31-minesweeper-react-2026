import styles from './Cell.module.css';

function Cell({ value, isRevealed, isFlagged, onClick, onRightClick }) {
  const numberClass = value ? styles[`number${value}`] : '';

  return (
    <button
      type="button"
      className={`${styles.cell} ${isRevealed ? styles.revealed : ''} ${numberClass}`}
      onClick={onClick}
      onContextMenu={(event) => {
        event.preventDefault();
        onRightClick();
      }}
      disabled={isRevealed}
    >
      {isFlagged && '🚩'}
      {!isFlagged && isRevealed && value}
    </button>
  );
}

export default Cell;
