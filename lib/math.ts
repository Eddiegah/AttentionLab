/**
 * Small, dependency-free linear algebra primitives -- everything AttentionLab
 * computes runs through these, on whatever sentence you actually type. No
 * pre-canned example data.
 */

export type Vec = number[];
export type Mat = number[][];

/** A seedable PRNG (mulberry32) -- deterministic so the same input always
 * produces the same numbers, unlike Math.random(). Used both for per-word
 * embeddings (same word -> same vector, every time) and for the fixed
 * "projection weight" matrices below. */
export function mulberry32(seed: number): () => number {
  let s = seed | 0;
  return function () {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a string hash, used to seed the PRNG from a string. */
export function hashString(str: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function randomVector(seedStr: string, length: number): Vec {
  const rng = mulberry32(hashString(seedStr));
  const v: Vec = new Array(length);
  for (let i = 0; i < length; i++) v[i] = rng() * 2 - 1;
  return v;
}

export function randomMatrix(seedStr: string, rows: number, cols: number): Mat {
  const rng = mulberry32(hashString(seedStr));
  const m: Mat = [];
  for (let r = 0; r < rows; r++) {
    const row: Vec = new Array(cols);
    for (let c = 0; c < cols; c++) row[c] = (rng() * 2 - 1) * 0.6;
    m.push(row);
  }
  return m;
}

export function matmul(a: Mat, b: Mat): Mat {
  const rows = a.length;
  const inner = b.length;
  const cols = b[0]?.length ?? 0;
  const out: Mat = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 0; i < rows; i++) {
    for (let k = 0; k < inner; k++) {
      const aik = a[i][k];
      if (aik === 0) continue;
      for (let j = 0; j < cols; j++) {
        out[i][j] += aik * b[k][j];
      }
    }
  }
  return out;
}

export function transpose(a: Mat): Mat {
  const rows = a.length;
  const cols = a[0]?.length ?? 0;
  const out: Mat = Array.from({ length: cols }, () => new Array(rows).fill(0));
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out[j][i] = a[i][j];
  return out;
}

export function scaleMat(a: Mat, s: number): Mat {
  return a.map((row) => row.map((v) => v * s));
}

/** Numerically stable softmax -- subtracts the row max before exponentiating
 * so large scores don't overflow. Every row sums to (very close to) 1. */
export function softmax(row: Vec): Vec {
  const max = Math.max(...row);
  const exps = row.map((v) => Math.exp(v - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((v) => v / sum);
}

export function softmaxRows(a: Mat): Mat {
  return a.map(softmax);
}
