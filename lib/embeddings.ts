import { randomVector } from "./math";

/**
 * Real transformers learn embeddings from massive text corpora during
 * training -- that's *why* "king" and "queen" end up near each other in
 * vector space. We don't have a trained model here (bundling or fetching
 * one is a completely different project), so this demo uses deterministic
 * per-word vectors instead: the same word always maps to the same vector
 * (seeded by the word's own text), but the vectors carry no learned
 * semantic relationships. This is disclosed clearly in the UI -- the
 * lesson here is how attention *combines* embeddings, not where embeddings
 * come from.
 */
export function embedWord(word: string, dModel: number): number[] {
  return randomVector(`embed:${word.toLowerCase()}`, dModel);
}
