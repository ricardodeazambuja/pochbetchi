// Seeded Random & DNA Utilities

export const createRNG = (seed) => {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
};

export const generateDNA = () => {
  const chars = '0123456789ABCDEF';
  let seed = '';
  for (let i = 0; i < 12; i++) seed += chars[Math.floor(Math.random() * 16)];
  return seed;
};

export const seedToNumber = (seed) => {
  let num = 0;
  for (let i = 0; i < seed.length; i++) num = (num * 16 + parseInt(seed[i], 16)) & 0x7fffffff;
  return num || 1;
};
