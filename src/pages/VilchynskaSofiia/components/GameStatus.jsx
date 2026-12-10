import { GAME_MESSAGE } from '../constants/game';

import VisuallyHidden from './VisuallyHidden';

function GameStatus({ status }) {
  return (
    <VisuallyHidden as="p" role="status" aria-live="polite">
      {GAME_MESSAGE[status]}
    </VisuallyHidden>
  );
}

export default GameStatus;
