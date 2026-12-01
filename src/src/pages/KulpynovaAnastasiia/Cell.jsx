import styles from './Cell.module.css';

function Cell({ value, isRevealed, onClick }) {
  return (
    <button
      className={`${styles.cell} ${isRevealed ? styles.revealed : ''}`}
      onClick={onClick}
      disabled={isRevealed}
    >
      {isRevealed ? value : ''}
    </button>
  );
}

export default Cell;
