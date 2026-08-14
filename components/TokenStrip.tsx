"use client";

export function TokenStrip({
  tokens,
  focusIndex,
  onFocus,
}: {
  tokens: string[];
  focusIndex: number;
  onFocus: (i: number) => void;
}) {
  return (
    <div className="token-strip">
      {tokens.map((t, i) => (
        <button key={i} className={`token-chip ${focusIndex === i ? "selected" : ""}`} onClick={() => onFocus(i)}>
          {t}
        </button>
      ))}
    </div>
  );
}
