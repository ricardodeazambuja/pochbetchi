// Game Constants
export const TICK_INTERVAL_MS = 1000;
export const SAVE_INTERVAL_MS = 30000; // Real-time save interval (30s)
export const STORAGE_KEY = 'pochbetchi-save-v3';
export const STORAGE_KEY_HISTORY = 'pochbetchi-history-v1';

// Stats Constants - Slower decay for realistic timelines
// 100 hunger / 0.005 per sec = 20,000 sec = ~5.5 hours
export const BASE_DECAY_RATES = { 
  hunger: 0.005, 
  happiness: 0.004, 
  energy: 0.002 
};

export const HEALTH_DECAY_THRESHOLD = 20;
export const HEALTH_DECAY_RATE = 0.05; // Slower health decay too
export const BASE_HEALTH_RECOVERY_RATE = 0.02;

// Categories & Actions
export const FOOD_CATEGORIES = {
  meat: 'meat', apple: 'fruit', cake: 'sweets', salad: 'healthy',
  maple: 'canadian', poutine: 'canadian', bbq: 'meat',
};

export const ACTIVITY_CATEGORIES = { games: 'gaming', ball: 'sports', book: 'reading', music: 'music' };

export const ACTIONS = {
  meat: { type: 'food', icon: '🍖', label: 'Meat', effects: { hunger: 25 }, cooldown: 3000, animation: 'eating' },
  apple: { type: 'food', icon: '🍎', label: 'Apple', effects: { hunger: 15, happiness: 5 }, cooldown: 2000, animation: 'eating' },
  cake: { type: 'food', icon: '🍰', label: 'Cake', effects: { hunger: 10, happiness: 20 }, cooldown: 5000, animation: 'eating' },
  salad: { type: 'food', icon: '🥗', label: 'Salad', effects: { hunger: 20, energy: 5 }, cooldown: 2500, animation: 'eating' },
  maple: { type: 'food', icon: '🍁', label: 'Syrup', effects: { hunger: 8, happiness: 25, energy: 10 }, cooldown: 6000, animation: 'eating' },
  poutine: { type: 'food', icon: '🍟', label: 'Poutine', effects: { hunger: 35, happiness: 15 }, cooldown: 4000, animation: 'eating' },
  bbq: { type: 'food', icon: '🔥', label: 'BBQ', effects: { hunger: 30, happiness: 10, energy: -5 }, cooldown: 5000, animation: 'eating' },
  games: { type: 'play', icon: '🎮', label: 'Games', effects: { happiness: 20, energy: -10 }, cooldown: 5000, animation: 'gaming' },
  ball: { type: 'play', icon: '⚽', label: 'Ball', effects: { happiness: 15, energy: -15, hunger: -5 }, cooldown: 4000, animation: 'playing' },
  book: { type: 'play', icon: '📚', label: 'Read', effects: { happiness: 10, energy: -3 }, cooldown: 3000, animation: 'reading' },
  music: { type: 'play', icon: '🎵', label: 'Music', effects: { happiness: 12, energy: 5 }, cooldown: 4000, animation: 'dancing' },
  sleep: { type: 'rest', icon: '💤', label: 'Sleep', toggle: 'isSleeping', animation: 'sleeping' },
  bath: { type: 'rest', icon: '🛁', label: 'Bath', effects: { happiness: 10, energy: 8 }, cooldown: 8000, animation: 'bathing' },
  medicine: { type: 'rest', icon: '💊', label: 'Medicine', effects: { health: 30 }, cooldown: 30000, animation: 'healing' },
};

// Sleep recovers stats faster than normal time
export const SLEEP_EFFECTS = { energy: 0.05, happiness: -0.001, hunger: -0.002 };

// Growth Stages (in ms)
const MIN = 60 * 1000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

export const GROWTH_STAGES = {
  egg: { minAge: 0, name: 'Egg', features: [] },
  baby: { minAge: 1 * MIN, name: 'Baby', features: ['body', 'eyes', 'mouth'] },
  child: { minAge: 1 * DAY, name: 'Child', features: ['body', 'eyes', 'mouth', 'blush', 'limbs'] },
  teen: { minAge: 3 * DAY, name: 'Teen', features: ['body', 'eyes', 'mouth', 'blush', 'limbs', 'pattern'] },
  adult: { minAge: 7 * DAY, name: 'Adult', features: ['body', 'eyes', 'mouth', 'blush', 'limbs', 'pattern', 'accessory'] },
};
