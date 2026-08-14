"use client";

import { weightColor } from "../lib/color";

export function AttentionMatrix({
  tokens,
  weights,
  focusIndex,
  onFocus,
}: {
  tokens: string[];
  weights: number[][];
  focusIndex: number;
  onFocus: (i: number) => void;
}) {
  const n = tokens.length;
  const cell = 30;
  const labelSpace = 96;
  const size = labelSpace + n * cell + 8;

  return (
    <svg width={size} height={size} className="attention-matrix" role="img" aria-label="Attention weight matrix">
      {tokens.map((t, j) => {
        const x = labelSpace + j * cell + cell / 2;
        const y = labelSpace - 10;
        return (
          <text key={`c${j}`} x={x} y={y} textAnchor="start" fontSize="11" fill="#8b96b3" transform={`rotate(-40 ${x} ${y})`}>
            {t}
          </text>
        );
      })}
      {tokens.map((t, i) => (
        <g key={`r${i}`}>
          <text
            x={labelSpace - 10}
            y={labelSpace + i * cell + cell / 2 + 4}
            textAnchor="end"
            fontSize="11"
            fill={focusIndex === i ? "#ffcf6b" : "#8b96b3"}
            style={{ cursor: "pointer" }}
            onClick={() => onFocus(i)}
          >
            {t}
          </text>
          {weights[i].map((w, j) => (
            <rect
              key={j}
              x={labelSpace + j * cell}
              y={labelSpace + i * cell}
              width={cell - 2}
              height={cell - 2}
              rx={3}
              fill={weightColor(w)}
              stroke={focusIndex === i ? "#ffcf6b" : "none"}
              strokeWidth={focusIndex === i ? 1.5 : 0}
              style={{ cursor: "pointer" }}
              onClick={() => onFocus(i)}
            >
              <title>{`${t} → ${tokens[j]}: ${(w * 100).toFixed(1)}%`}</title>
            </rect>
          ))}
        </g>
      ))}
    </svg>
  );
}
