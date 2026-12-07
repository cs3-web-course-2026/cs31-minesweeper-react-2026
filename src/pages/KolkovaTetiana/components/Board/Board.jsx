import { useSelector } from '../../store/storeContext';
import { selectBoardDimensions } from '../../store/minesweeperSlice';
import { Cell } from '../Cell/Cell';
import styles from './Board.module.css';

export function Board() {
  const { rows, cols } = useSelector(selectBoardDimensions);

  return (
    <section
      className={styles.board}
      style={{ '--rows': rows, '--cols': cols }}
      aria-label="Ігрове поле"
    >
      {Array.from({ length: rows }, (_, rowIdx) =>
        Array.from({ length: cols }, (__, colIdx) => (
          <Cell key={`${rowIdx}-${colIdx}`} row={rowIdx} col={colIdx} />
        ))
      )}
    </section>
  );
}