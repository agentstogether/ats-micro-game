// One object per level. start: [x, y]. goal: [x, y, radius].
// Optional planets: [{ x, y, radius, strength }] — pull the ship toward them.
const LEVELS = [
  { start: [60, 200], goal: [560, 200, 24] },
  { start: [60, 60], goal: [560, 340, 20], planets: [{ x: 300, y: 100, radius: 28, strength: 6000 }] },
];
