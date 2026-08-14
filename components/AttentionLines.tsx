"use client";

export function AttentionLines({ tokens, weights, focusIndex }: { tokens: string[]; weights: number[][]; focusIndex: number }) {
  const n = tokens.length;
  const width = Math.max(560, n * 74);
  const height = 170;
  const y1 = 44;
  const y2 = 126;
  const spacing = width / (n + 1);
  const positions = tokens.map((_, i) => spacing * (i + 1));
  const row = weights[focusIndex];

  return (
    <svg width={width} height={height} className="attention-lines" role="img" aria-label="Attention connections from the selected token">
      {tokens.map((_, j) => (
        <line
          key={j}
          x1={positions[focusIndex]}
          y1={y1}
          x2={positions[j]}
          y2={y2}
          stroke="#ffcf6b"
          strokeWidth={Math.max(0.6, row[j] * 16)}
          strokeOpacity={Math.max(0.1, row[j])}
        />
      ))}
      {tokens.map((t, i) => (
        <g key={`top${i}`}>
          <circle cx={positions[i]} cy={y1} r={4.5} fill={i === focusIndex ? "#ffcf6b" : "#5fd0ff"} />
          <text x={positions[i]} y={y1 - 12} textAnchor="middle" fontSize="12" fill="#e8ecf5">
            {t}
          </text>
        </g>
      ))}
      {tokens.map((t, j) => (
        <g key={`bot${j}`}>
          <circle cx={positions[j]} cy={y2} r={4.5} fill="#6fe3a3" />
          <text x={positions[j]} y={y2 + 20} textAnchor="middle" fontSize="12" fill="#e8ecf5">
            {t}
          </text>
          <text x={positions[j]} y={y2 + 34} textAnchor="middle" fontSize="10" fill="#5c6785">
            {(row[j] * 100).toFixed(0)}%
          </text>
        </g>
      ))}
    </svg>
  );
}
