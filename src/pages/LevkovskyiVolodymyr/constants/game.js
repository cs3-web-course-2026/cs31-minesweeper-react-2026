export const CELL_TYPE = {
  EMPTY: 'empty',
  MINE: 'mine',
};

export const CELL_STATE = {
  CLOSED: 'closed',
  OPENED: 'opened',
  FLAGGED: 'flagged',
};

export const GAME_STATUS = {
  STOP: 'stop',
  PROCESS: 'process',
  WIN: 'win',
  LOSE: 'lose',
};

export const BOARD_CONFIG = {
  DEFAULT_ROWS: 6,
  DEFAULT_COLS: 6,
  DEFAULT_MINES: 6,
};

export const TICK_INTERVAL_MS = 1000;
