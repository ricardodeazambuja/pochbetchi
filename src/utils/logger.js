// Debug Logger
const DEBUG = true;

export const log = {
  tick: (...args) => DEBUG && console.log('%c[TICK]', 'color: gray', ...args),
  stat: (...args) => DEBUG && console.info('%c[STAT]', 'color: cyan', ...args),
  action: (...args) => DEBUG && console.log('%c[ACTION]', 'color: lime', ...args),
  save: (...args) => DEBUG && console.info('%c[SAVE]', 'color: orange', ...args),
  load: (...args) => DEBUG && console.info('%c[LOAD]', 'color: yellow', ...args),
  death: (...args) => DEBUG && console.warn('%c[DEATH]', 'color: red', ...args),
  dna: (...args) => DEBUG && console.info('%c[DNA]', 'color: magenta', ...args),
  growth: (...args) => DEBUG && console.info('%c[GROWTH]', 'color: lightgreen', ...args),
  time: (label) => DEBUG && console.time(label),
  timeEnd: (label) => DEBUG && console.timeEnd(label),
};
