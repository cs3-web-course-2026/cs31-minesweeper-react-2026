import { CELL_STATE, CELL_TYPE, GAME_STATUS } from '../gameLogic';
import darylImg from '../images/daryl.jpg';
import carlImg from '../images/carl.jpg';
import walkerImg from '../images/walker.jpg';
import styles from '../WalkingSweeper.module.css';

function buildAriaLabel(cell, row, col, status, isTriggered) {
  const position = `Row ${row + 1}, column ${col + 1}`;

  if (cell.state === CELL_STATE.FLAGGED) {
    if (status === GAME_STATUS.LOSE && cell.type !== CELL_TYPE.MINE) {
      return `${position}, false alarm by Carl`;
    }

    return `${position}, marked walker spotted by Daryl`;
  }

  if (cell.state === CELL_STATE.CLOSED) {
    return `${position}, closed`;
  }

  if (cell.type === CELL_TYPE.MINE) {
    return isTriggered
      ? `${position}, triggered walker bite`
      : `${position}, walker lurking`;
  }

  if (cell.neighborMines === 0) {
    return `${position}, cleared empty cell`;
  }

  return `${position}, cleared, ${cell.neighborMines} adjacent walkers`;
}

function getCellClassNames(cell, status, isTriggered) {
  if (cell.state === CELL_STATE.CLOSED) {
    return [styles.cell, styles.cellClosed].join(' ');
  }

  if (cell.state === CELL_STATE.FLAGGED) {
    const isWrongFlag =
      status === GAME_STATUS.LOSE && cell.type !== CELL_TYPE.MINE;
    const flagClass = isWrongFlag
      ? styles.cellFlaggedWrong
      : styles.cellFlaggedMine;

    return [styles.cell, styles.cellClosed, styles.cellFlagged, flagClass].join(
      ' ',
    );
  }

  if (cell.type === CELL_TYPE.MINE) {
    const classes = [styles.cell, styles.cellOpened, styles.cellMine];

    if (isTriggered) {
      classes.push(styles.cellMineExploded);
    }

    return classes.join(' ');
  }

  const classes = [styles.cell, styles.cellOpened];

  if (cell.neighborMines > 0) {
    classes.push(styles[`cellNumber${cell.neighborMines}`]);
  }

  return classes.join(' ');
}

function renderCellContent(cell, status, isTriggered) {
  if (cell.state === CELL_STATE.CLOSED) {
    return null;
  }

  if (cell.state === CELL_STATE.FLAGGED) {
    const isWrongFlag =
      status === GAME_STATUS.LOSE && cell.type !== CELL_TYPE.MINE;

    if (isWrongFlag) {
      return (
        <>
          <img
            src={carlImg}
            alt="Carl Grimes"
            className={styles.cellPortrait}
          />
          <span className={styles.iconWrong} aria-hidden="true">
            ×
          </span>
        </>
      );
    }

    return (
      <img src={darylImg} alt="Daryl Dixon" className={styles.cellPortrait} />
    );
  }

  if (cell.type === CELL_TYPE.MINE) {
    if (isTriggered) {
      return (
        <img
          src={walkerImg}
          alt="Triggered walker bite"
          className={`${styles.cellPortrait} ${styles.cellPortraitBitten}`}
        />
      );
    }

    return (
      <img src={walkerImg} alt="Walker" className={styles.cellPortrait} />
    );
  }

  return cell.neighborMines > 0 ? cell.neighborMines : null;
}

function Cell({ cell, row, col, status, isTriggered, onOpen, onFlag }) {
  const handleContextMenu = (event) => {
    event.preventDefault();
    onFlag(row, col);
  };

  return (
    <button
      type="button"
      className={getCellClassNames(cell, status, isTriggered)}
      aria-label={buildAriaLabel(cell, row, col, status, isTriggered)}
      onClick={() => onOpen(row, col)}
      onContextMenu={handleContextMenu}
    >
      {renderCellContent(cell, status, isTriggered)}
    </button>
  );
}

export default Cell;
