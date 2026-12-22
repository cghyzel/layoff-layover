/** mulberry32: small deterministic PRNG (from meiri-chengyu). */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick one item from a list, the same one every time for the same seed and salt. */
/** Consecutive games have consecutive seeds, so the next game always reads a different one (R-34). */
export const variant = <T>(items: readonly T[], seed: number): T => items[Math.abs(seed) % items.length];

export function pick<T>(items: readonly T[], seed: number, salt: number): T {
  return items[Math.floor(mulberry32(seed + salt * 7919)() * items.length)];
}
