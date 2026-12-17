import { ARIA_LABEL } from '../constants/game';
import { createCellKey } from '../utils/board';

import CellButton from './CellButton';

import styles from './Board.module.css';

function Board({ board, isGameOver, onReveal, onFlag }) {
  const boardStyle = {
    '--board-rows': board.length,
    '--board-columns': board[0].length,
  };

  return (
    <div
      className={styles.board}
      role="group"
      aria-label={ARIA_LABEL.BOARD}
      style={boardStyle}
    >
      {board.map((boardRow, row) =>
        boardRow.map((cell, col) => (
          <CellButton
            key={createCellKey(row, col)}
            cell={cell}
            row={row}
            col={col}
            isGameOver={isGameOver}
            onReveal={onReveal}
            onFlag={onFlag}
          />
        )),
      )}
    </div>
  );
}

export default Board;
