/** Kleiner Zufallsgenerator mit festem Startwert, damit Illustrationen bei jedem Build gleich aussehen. */
export function seeded(seed: number): (min: number, max: number) => number {
  let a = seed;
  return (min, max) => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return min + (((t ^ (t >>> 14)) >>> 0) / 4294967296) * (max - min);
  };
}

export const r1 = (n: number): number => Math.round(n * 10) / 10;
