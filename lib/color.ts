/** Diverging scale for embedding values (roughly -1..1): cool blue for
 * negative, warm amber for positive, dim neutral near zero. */
export function divergingColor(value: number): string {
  const v = Math.max(-1, Math.min(1, value));
  if (v >= 0) {
    const t = v;
    const r = Math.round(40 + t * 215);
    const g = Math.round(46 + t * 137);
    const b = Math.round(58 + t * 0);
    return `rgb(${r}, ${g}, ${b})`;
  }
  const t = -v;
  const r = Math.round(40 + t * 20);
  const g = Math.round(46 + t * 110);
  const b = Math.round(58 + t * 197);
  return `rgb(${r}, ${g}, ${b})`;
}

/** Sequential scale for attention weights (0..1, non-negative). */
export function weightColor(value: number): string {
  const t = Math.max(0, Math.min(1, value));
  const r = Math.round(24 + t * 231);
  const g = Math.round(28 + t * 164);
  const b = Math.round(40 + t * 20);
  return `rgb(${r}, ${g}, ${b})`;
}
