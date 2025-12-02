import { createRNG, seedToNumber, generateDNA } from '../utils/rng';
import { BODY_COLORS, SPECIES } from './constants';

export { generateDNA };

// Generate Traits from DNA
export const generatePetTraits = (dna) => {
  const rng = createRNG(seedToNumber(dna));
  
  const physical = {
    species: Math.floor(rng() * SPECIES.length),
    bodyColor: Math.floor(rng() * BODY_COLORS.length),
    secondaryColor: Math.floor(rng() * BODY_COLORS.length),
    eyeStyle: Math.floor(rng() * 8),
    mouthStyle: Math.floor(rng() * 6),
    hasBlush: rng() > 0.3,
    hasSpots: rng() > 0.7,
    hasStripes: rng() > 0.8,
    armStyle: Math.floor(rng() * 4), // 0=none, 1-3=different arms
    legStyle: Math.floor(rng() * 4),
    accessory: Math.floor(rng() * 8), // 0=none, 1-7=different accessories
    faceOffsetY: Math.floor(rng() * 3) - 1, // -1, 0, or 1
    bodyScale: 0.85 + rng() * 0.3, // 0.85 to 1.15
  };
  
  // Personality
  const rawTraits = {
    appetite: 10 + rng() * 30,
    playfulness: 10 + rng() * 30,
    laziness: 10 + rng() * 30,
    resilience: 10 + rng() * 30,
  };
  const sum = Object.values(rawTraits).reduce((a, b) => a + b, 0);
  const personality = {};
  for (const [k, v] of Object.entries(rawTraits)) personality[k] = Math.round((v / sum) * 100);
  
  // Preferences
  const foodPrefs = { meat: rng(), fruit: rng(), sweets: rng(), healthy: rng(), canadian: rng() };
  const maxPref = Math.max(...Object.values(foodPrefs));
  for (const k of Object.keys(foodPrefs)) foodPrefs[k] = Math.round((foodPrefs[k] / maxPref) * 100);
  
  const activityPrefs = { gaming: rng(), sports: rng(), reading: rng(), music: rng() };
  const maxAct = Math.max(...Object.values(activityPrefs));
  for (const k of Object.keys(activityPrefs)) activityPrefs[k] = Math.round((activityPrefs[k] / maxAct) * 100);
  
  return { physical, personality, foodPrefs, activityPrefs };
};
