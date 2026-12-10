import Cell from './Cell';
import styles from '../WalkingSweeper.module.css';

function Board({ board, status, triggeredCell, onOpenCell, onToggleFlag }) {
  return (
    <section
      className={styles.boardFrame}
      aria-label="The Walking Sweeper game board"
    >
      <div className={styles.board}>
        {board.map((rowCells, rowIndex) =>
          rowCells.map((cell, colIndex) => {
            const isTriggered =
              triggeredCell !== null &&
              triggeredCell.row === rowIndex &&
              triggeredCell.col === colIndex;

            return (
              <Cell
                key={`${rowIndex}-${colIndex}`}
                cell={cell}
                row={rowIndex}
                col={colIndex}
                status={status}
                isTriggered={isTriggered}
                onOpen={onOpenCell}
                onFlag={onToggleFlag}
              />
            );
          }),
        )}
      </div>
    </section>
  );
}

export default Board;
