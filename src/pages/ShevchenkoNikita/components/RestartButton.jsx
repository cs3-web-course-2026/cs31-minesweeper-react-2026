import smileDefault from '../assets/images/smile_default.png';
import smileLoss from '../assets/images/smile_loss.png';
import smileWin from '../assets/images/smile_win.png';
import { GAME_STATUS } from '../constants/game';
import styles from './RestartButton.module.css';

function RestartButton({ gameStatus, onRestart }) {
  let smileSource = smileDefault;
  if (gameStatus === GAME_STATUS.WIN) {
    smileSource = smileWin;
  }
  if (gameStatus === GAME_STATUS.LOSE) {
    smileSource = smileLoss;
  }

  return (
    <button
      type="button"
      className={styles.button}
      aria-label="Restart game"
      onClick={onRestart}
    >
      <img className={styles.smile} src={smileSource} alt="Restart game" />
    </button>
  );
}

export default RestartButton;
