export const GAME_CONFIG = Object.freeze({
  rows: 10,
  cols: 10,
  mineCount: 15,
});

export const TIMER_INTERVAL_MS = 1000;
export const COUNTER_MAX = 999;
export const COUNTER_DIGITS = 3;
export const FLAG_KEY = 'f';

export const CELL_TYPE = Object.freeze({
  EMPTY: 'empty',
  MINE: 'mine',
});

export const CELL_STATE = Object.freeze({
  CLOSED: 'closed',
  OPENED: 'opened',
  FLAGGED: 'flagged',
});

export const GAME_STATUS = Object.freeze({
  READY: 'ready',
  PLAYING: 'playing',
  WON: 'won',
  LOST: 'lost',
});

export const GAME_ACTION = Object.freeze({
  OPEN_CELL: 'openCell',
  TOGGLE_FLAG: 'toggleFlag',
  TICK: 'tick',
  RESTART: 'restart',
});

export const CELL_VIEW = Object.freeze({
  CLOSED: 'closed',
  FLAGGED: 'flagged',
  WRONG_FLAG: 'wrongFlag',
  MINE: 'mine',
  EXPLODED_MINE: 'explodedMine',
  EMPTY: 'empty',
  NUMBER: 'number',
});

export const CELL_SYMBOL = Object.freeze({
  FLAG: '🚩',
  WRONG_FLAG: '🚩❌',
  MINE: '💣',
  EXPLOSION: '💥',
});

export const NEIGHBOR_OFFSETS = Object.freeze([
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
]);

const HINT_MESSAGE =
  'Click a cell to open it. Right-click or press F to place a flag.';

export const STATUS_FACES = Object.freeze({
  [GAME_STATUS.READY]: '🙂',
  [GAME_STATUS.PLAYING]: '🙂',
  [GAME_STATUS.WON]: '😎',
  [GAME_STATUS.LOST]: '😵',
});

export const STATUS_MESSAGES = Object.freeze({
  [GAME_STATUS.READY]: HINT_MESSAGE,
  [GAME_STATUS.PLAYING]: HINT_MESSAGE,
  [GAME_STATUS.WON]: 'You win! All safe cells are opened.',
  [GAME_STATUS.LOST]: 'Game over! You hit a mine.',
});
