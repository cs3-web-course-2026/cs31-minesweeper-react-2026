import { useSelector, useDispatch } from '../../store/storeContext';
import {
  selectCell,
  selectGameStatus,
  selectIsCellExploded,
  openCell,
  toggleFlag,
} from '../../store/minesweeperSlice';
import styles from './Cell.module.css';

export function Cell({ row, col }) {
  const dispatch = useDispatch();
  const cell = useSelector(selectCell(row, col));
  const gameStatus = useSelector(selectGameStatus);
  const isExploded = useSelector(selectIsCellExploded(row, col));

  const handleClick = () => {
    dispatch(openCell({ row, col }));
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      dispatch(openCell({ row, col }));
    }
  };

  const handleContextMenu = (event) => {
    event.preventDefault();
    dispatch(toggleFlag({ row, col }));
  };

  let cellClass = styles.cell;
  let content = null;

  if (cell.state === 'closed') {
    cellClass += ` ${styles.closed}`;
  } else if (cell.state === 'flagged') {
    if (gameStatus === 'lose' && cell.type !== 'mine') {
      cellClass += ` ${styles.flagWrong}`;
    } else {
      cellClass += ` ${styles.flag}`;
    }
    content = '🚩';
  } else if (cell.state === 'opened') {
    if (cell.type === 'mine') {
      cellClass += ` ${isExploded ? styles.mineExploded : styles.mine}`;
      content = isExploded ? '💥' : '💣';
    } else {
      cellClass += ` ${styles.open}`;
      if (cell.neighborMines > 0) {
        cellClass += ` ${styles[`val${cell.neighborMines}`]}`;
        content = cell.neighborMines;
      }
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      className={cellClass}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onContextMenu={handleContextMenu}
    >
      {content}
    </div>
  );
}