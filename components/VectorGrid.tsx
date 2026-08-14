"use client";

import { divergingColor } from "../lib/color";

export function VectorGrid({
  tokens,
  vectors,
  highlightIndex,
}: {
  tokens: string[];
  vectors: number[][];
  highlightIndex?: number | null;
}) {
  return (
    <div className="vector-grid">
      {tokens.map((t, i) => (
        <div key={i} className={`vector-row ${highlightIndex === i ? "highlight" : ""}`}>
          <span className="vector-label">{t}</span>
          <div className="vector-cells">
            {vectors[i].map((v, j) => (
              <div key={j} className="vector-cell" style={{ background: divergingColor(v) }} title={v.toFixed(3)} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
