// A small seeded random generator (mulberry32). The whole game draws from
// `state.rng`, so the same seed and the same choices give the same run.

export function nextRandom(state) {
  let t = (state.rng = (state.rng + 0x6d2b79f5) >>> 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function pick(state, list) {
  return list[Math.floor(nextRandom(state) * list.length)];
}

export function newSeed() {
  return (Math.random() * 4294967296) >>> 0;
}
