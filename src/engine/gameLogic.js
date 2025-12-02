import { GROWTH_STAGES } from './constants';

export const getGrowthStage = (gameAgeMs) => {
  const stages = Object.entries(GROWTH_STAGES).reverse();
  for (const [key, stage] of stages) {
    if (gameAgeMs >= stage.minAge) return { key, ...stage };
  }
  return { key: 'egg', ...GROWTH_STAGES.egg };
};

export const getMood = (stats, isDead) => {
  if (isDead) return 'dead';
  if (stats.health < 15) return 'dying';
  if (stats.energy < 15) return 'exhausted';
  if (stats.hunger < 15) return 'starving';
  const avg = (stats.hunger + stats.happiness + stats.energy) / 3;
  if (stats.health < 40) return 'sick';
  if (avg < 25) return 'sick';
  if (avg < 45) return 'sad';
  if (avg > 75) return 'happy';
  return 'neutral';
};
