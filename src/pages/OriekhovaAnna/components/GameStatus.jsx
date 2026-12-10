import { formatSector, GAME_STATUS } from '../gameLogic';
import styles from '../WalkingSweeper.module.css';

function getBannerClass(status) {
  if (status === GAME_STATUS.WIN) {
    return `${styles.statusBanner} ${styles.statusBannerWin}`;
  }

  if (status === GAME_STATUS.PROCESS) {
    return `${styles.statusBanner} ${styles.statusBannerProcess}`;
  }

  return styles.statusBanner;
}

function getStatusText(status, triggeredCell) {
  if (status === GAME_STATUS.WIN) {
    return 'Walkie-Talkie: "Alexandria is safe! Every walker marked or cleared."';
  }

  if (status === GAME_STATUS.LOSE && triggeredCell) {
    const sector = formatSector(triggeredCell.row, triggeredCell.col);

    return `Walkie-Talkie: "We are the walking dead." — Walker triggered in Sector ${sector}!`;
  }

  return 'Walkie-Talkie: "Alexandria perimeter clear. Watch your step, survivor."';
}

function GameStatus({ status, triggeredCell }) {
  return (
    <p className={getBannerClass(status)} role="status" aria-live="polite">
      {getStatusText(status, triggeredCell)}
    </p>
  );
}

export default GameStatus;
