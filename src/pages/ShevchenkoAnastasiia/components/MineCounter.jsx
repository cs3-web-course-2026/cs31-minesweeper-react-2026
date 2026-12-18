import CounterDisplay from './CounterDisplay';

function MineCounter({ flagsLeft }) {
  return (
    <CounterDisplay
      icon="🚩"
      label="Залишилось прапорців"
      value={flagsLeft}
      live="polite"
    />
  );
}

export default MineCounter;