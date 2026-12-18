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
  PROCESS: 'process',
  WIN: 'win',
  LOSE: 'lose',
};

export const GAME_ACTION = {
  REVEAL_CELL: 'REVEAL_CELL',
  TOGGLE_FLAG: 'TOGGLE_FLAG',
  TICK: 'TICK',
  RESTART: 'RESTART',
};

export const GAME_CONFIG = {
  rows: 9,
  cols: 9,
  minesCount: 10,
};

export const NEIGHBOR_OFFSETS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export const MS_IN_SECOND = 1000;
export const TIMER_INTERVAL_MS = 250;
export const SECONDS_IN_MINUTE = 60;
export const COUNTER_DIGITS = 3;
export const TIME_DIGITS = 2;
export const FLAG_KEY_CODE = 'KeyF';

export const COUNTER_VARIANT = {
  FLAGS: 'flags',
  TIMER: 'timer',
};

export const CELL_VIEW = {
  CLOSED: 'closed',
  FLAGGED: 'flagged',
  FLAGGED_MINE: 'flaggedMine',
  WRONG_FLAG: 'wrongFlag',
  MINE: 'mine',
  EXPLODED: 'exploded',
  EMPTY: 'empty',
  NUMBER: 'number',
};

export const CELL_DESCRIPTION = {
  [CELL_VIEW.CLOSED]: 'закрита',
  [CELL_VIEW.FLAGGED]: 'прапорець',
  [CELL_VIEW.FLAGGED_MINE]: 'прапорець на міні',
  [CELL_VIEW.WRONG_FLAG]: 'помилковий прапорець',
  [CELL_VIEW.MINE]: 'міна',
  [CELL_VIEW.EXPLODED]: 'міна, що вибухнула',
  [CELL_VIEW.EMPTY]: 'відкрита, порожня',
  [CELL_VIEW.NUMBER]: 'відкрита, мін поруч',
};

export const GAME_MESSAGE = {
  [GAME_STATUS.PROCESS]: '',
  [GAME_STATUS.WIN]: 'Перемога! Поле чисте.',
  [GAME_STATUS.LOSE]: 'Бум! Гру програно.',
};

export const ARIA_LABEL = {
  BOARD: 'Ігрове поле',
  RESTART: 'Нова гра',
  TIMER: 'Час гри',
  FLAGS_LEFT: 'Залишилось прапорців:',
};

export const MINES_ERROR_MESSAGE = 'Мін має бути менше, ніж клітинок на полі.';
