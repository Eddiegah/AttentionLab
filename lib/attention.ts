/**
 * The real scaled dot-product self-attention mechanism from "Attention Is
 * All You Need" (Vaswani et al., 2017) -- computed on whatever tokens you
 * pass in, not looked up from a table of pre-rendered examples.
 *
 *   Attention(Q, K, V) = softmax( Q K^T / sqrt(d_k) ) V
 *
 * What's real: the matrix multiplications, the scaling, the softmax, the
 * weighted sum -- all genuinely computed each time.
 *
 * What's simplified (and disclosed): the Q/K/V projection weights (Wq, Wk,
 * Wv) would normally be *learned* through training on huge datasets. Here
 * they're fixed, deterministically-seeded matrices instead -- real matrices
 * doing real matrix multiplication, just not weights that came from
 * gradient descent on real text. That's a genuinely different, much larger
 * project (see lib/embeddings.ts for the same caveat on word vectors).
 */

import { Mat, matmul, randomMatrix, scaleMat, softmaxRows, transpose } from "./math";
import { embedWord } from "./embeddings";

export const D_MODEL = 8;
export const MAX_HEADS = 4;
export const D_K = D_MODEL / MAX_HEADS;

export interface HeadResult {
  Q: Mat;
  K: Mat;
  V: Mat;
  scores: Mat;
  scaledScores: Mat;
  weights: Mat; // softmax(scaledScores) -- each row sums to 1
  output: Mat;
}

export interface AttentionResult {
  tokens: string[];
  embeddings: Mat;
  heads: HeadResult[];
  combinedOutput: Mat;
}

function projectionsForHead(head: number) {
  return {
    Wq: randomMatrix(`Wq-head${head}`, D_MODEL, D_K),
    Wk: randomMatrix(`Wk-head${head}`, D_MODEL, D_K),
    Wv: randomMatrix(`Wv-head${head}`, D_MODEL, D_K),
  };
}

// Computed once at module load -- a fixed "model" every visitor sees the
// same projection weights for, so results are reproducible across visits.
const HEAD_PROJECTIONS = Array.from({ length: MAX_HEADS }, (_, h) => projectionsForHead(h));

export function computeAttention(tokens: string[], numHeads: number = MAX_HEADS): AttentionResult {
  const embeddings: Mat = tokens.map((t) => embedWord(t, D_MODEL));
  const heads: HeadResult[] = [];

  for (let h = 0; h < numHeads; h++) {
    const { Wq, Wk, Wv } = HEAD_PROJECTIONS[h];
    const Q = matmul(embeddings, Wq);
    const K = matmul(embeddings, Wk);
    const V = matmul(embeddings, Wv);
    const scores = matmul(Q, transpose(K));
    const scaledScores = scaleMat(scores, 1 / Math.sqrt(D_K));
    const weights = softmaxRows(scaledScores);
    const output = matmul(weights, V);
    heads.push({ Q, K, V, scores, scaledScores, weights, output });
  }

  const combinedOutput: Mat = tokens.map((_, i) => heads.flatMap((h) => h.output[i]));

  return { tokens, embeddings, heads, combinedOutput };
}
