// A seeded random source: the same seed always gives the same question. The
// build-time practice kit has a larger copy; this one ships to the browser.

function hashText(text) {
  let hash = 2166136261;
  for (const character of String(text)) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function createRandom(seed) {
  let state = hashText(seed);
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
  const random = {
    next,
    // A whole number from low to high, both included.
    int: (low, high) => low + Math.floor(next() * (high - low + 1)),
    nonzero(low, high) {
      let value = 0;
      while (value === 0) value = random.int(low, high);
      return value;
    },
    pick: (list) => list[Math.floor(next() * list.length)],
    chance: (share = 0.5) => next() < share,
    shuffle(list) {
      const copy = [...list];
      for (let index = copy.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(next() * (index + 1));
        [copy[index], copy[swap]] = [copy[swap], copy[index]];
      }
      return copy;
    },
  };
  return random;
}
