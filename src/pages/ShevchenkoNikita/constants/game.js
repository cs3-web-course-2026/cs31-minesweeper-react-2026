export const BOARD_SIZE = 16;
export const MINES_COUNT = 40;

export const CELL_STATE = {
  CLOSED: 'closed',
  OPEN: 'open',
  FLAGGED: 'flagged',
};

export const CELL_TYPE = {
  EMPTY: 'empty',
  MINE: 'mine',
};

export const GAME_STATUS = {
  IDLE: 'idle',
  PROCESS: 'process',
  WIN: 'win',
  LOSE: 'lose',
};

export const GAME_ACTION = {
  REVEAL: 'REVEAL',
  TOGGLE_FLAG: 'TOGGLE_FLAG',
  TICK: 'TICK',
  RESTART: 'RESTART',
};

export const NEIGHBOUR_OFFSETS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export const TIMER_INTERVAL_MS = 1000;
