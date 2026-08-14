/**
 * A real transformer uses subword tokenization (BPE / WordPiece / etc.) --
 * "understanding" gets split into pieces like "understand" + "ing". That's
 * a genuinely separate, involved topic on its own, so this demo
 * deliberately simplifies to word-level tokens (splitting off punctuation)
 * to keep the focus on attention itself. Disclosed, not hidden.
 */
export function tokenize(sentence: string): string[] {
  const matches = sentence.trim().match(/[\w']+|[.,!?;:]/g);
  return matches ?? [];
}
