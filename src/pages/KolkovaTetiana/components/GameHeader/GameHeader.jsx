import { FlagsCounter } from '../FlagsCounter/FlagsCounter';
import { RestartButton } from '../RestartButton/RestartButton';
import { Timer } from '../Timer/Timer';
import styles from './GameHeader.module.css';

export function GameHeader() {
  return (
    <header className={styles.header}>
      <FlagsCounter />
      <RestartButton />
      <Timer />
    </header>
  );
}