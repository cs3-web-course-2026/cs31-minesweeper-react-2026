import Cell from './Cell';

import styles from './Board.module.css';

function Board({ board, isLost, onOpenCell, onToggleFlag }) {
  return (
    <div
      className={styles.board}
      style={{ '--board-columns': board[0].length }}
      role="group"
      aria-label="Minefield"
    >
      {board.map((boardRow, row) =>
        boardRow.map((cell, col) => (
          <Cell
            key={`${row}-${col}`}
            cell={cell}
            row={row}
            col={col}
            isLost={isLost}
            onOpen={onOpenCell}
            onToggleFlag={onToggleFlag}
          />
        )),
      )}
    </div>
  );
}

export default Board;
