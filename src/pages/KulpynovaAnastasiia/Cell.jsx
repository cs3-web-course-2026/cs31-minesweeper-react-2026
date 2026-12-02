import styles from './Cell.module.css';

function Cell({ value, isRevealed, isFlagged, onClick, onRightClick }) {
  return (
    <button
      type="button"
      className={`${styles.cell} ${isRevealed ? styles.revealed : ''}`}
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
