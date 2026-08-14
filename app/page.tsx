"use client";

import { useMemo, useState } from "react";
import { tokenize } from "../lib/tokenize";
import { computeAttention, D_MODEL, D_K, MAX_HEADS } from "../lib/attention";
import { TokenStrip } from "../components/TokenStrip";
import { VectorGrid } from "../components/VectorGrid";
import { AttentionMatrix } from "../components/AttentionMatrix";
import { AttentionLines } from "../components/AttentionLines";

const DEFAULT_SENTENCE = "the cat sat on the mat because it was tired";
const HEAD_COLORS = ["#5fd0ff", "#6fe3a3", "#ffcf6b", "#ff8fb3"];

export default function Home() {
  const [sentence, setSentence] = useState(DEFAULT_SENTENCE);
  const [focusIndex, setFocusIndex] = useState(0);
  const [headIndex, setHeadIndex] = useState(0);

  const tokens = useMemo(() => tokenize(sentence), [sentence]);
  const result = useMemo(() => (tokens.length > 0 ? computeAttention(tokens) : null), [tokens]);
  const safeFocus = result ? Math.min(focusIndex, tokens.length - 1) : 0;
  const safeHead = Math.min(headIndex, MAX_HEADS - 1);

  return (
    <main className="page">
      <div className="hero">
        <div className="eyebrow">AttentionLab · Chapter 1</div>
        <h1>How transformers actually work, computed live</h1>
        <p>
          This is real scaled dot-product self-attention — the mechanism from &ldquo;Attention Is All You Need&rdquo; that every
          modern LLM is built on — genuinely computed on whatever you type below. Not a diagram. Not a pre-rendered example.
          Real matrix multiplications, running right now, in your browser.
        </p>
        <div className="input-card">
          <label htmlFor="sentence">Type a sentence</label>
          <input
            id="sentence"
            className="sentence-input"
            value={sentence}
            onChange={(e) => {
              setSentence(e.target.value);
              setFocusIndex(0);
            }}
            spellCheck={false}
          />
        </div>
      </div>

      {result && tokens.length > 1 && (
        <>
          <section className="chapter">
            <div className="chapter-num">01</div>
            <h2>Tokens</h2>
            <p>
              Real transformers split text into subword pieces (BPE/WordPiece) — &ldquo;understanding&rdquo; might become
              &ldquo;understand&rdquo; + &ldquo;ing&rdquo;. That&apos;s a genuinely separate topic on its own, so this demo
              simplifies to whole words. Click any token below — it&apos;ll stay selected as you scroll through the rest of the
              page.
            </p>
            <div className="viz-card">
              <TokenStrip tokens={tokens} focusIndex={safeFocus} onFocus={setFocusIndex} />
            </div>
          </section>

          <section className="chapter">
            <div className="chapter-num">02</div>
            <h2>Embeddings</h2>
            <p>
              Every token becomes a vector of {D_MODEL} numbers — its position in a {D_MODEL}-dimensional space. Each colored
              cell below is one number in that vector (blue = negative, amber = positive).
            </p>
            <div className="callout">
              <b>Honestly simplified:</b> real embeddings are <em>learned</em> from massive text corpora, which is why
              &ldquo;king&rdquo; and &ldquo;queen&rdquo; end up near each other in vector space. These are deterministic
              per-word vectors instead — the same word always gets the same vector, but there&apos;s no learned meaning behind
              it. The lesson here is how attention <em>combines</em> vectors, not where they come from.
            </div>
            <div className="viz-card">
              <VectorGrid tokens={tokens} vectors={result.embeddings} highlightIndex={safeFocus} />
            </div>
          </section>

          <section className="chapter">
            <div className="chapter-num">03</div>
            <h2>Query, Key, Value</h2>
            <p>
              Each embedding gets projected into three shorter vectors: a <b style={{ color: HEAD_COLORS[0] }}>Query</b> (what
              this token is looking for), a <b style={{ color: "#6fe3a3" }}>Key</b> (what this token offers, for others to
              match against), and a <b style={{ color: "#b38aff" }}>Value</b> (what this token actually contributes once
              attended to). Showing head {safeHead + 1}&apos;s projections below — every head has its own independent set.
            </p>
            <div className="viz-card">
              <div className="qkv-row">
                <div className="qkv-block">
                  <h3>
                    <span className="qkv-dot" style={{ background: "#5fd0ff" }} /> Query
                  </h3>
                  <VectorGrid tokens={tokens} vectors={result.heads[safeHead].Q} highlightIndex={safeFocus} />
                </div>
                <div className="qkv-block">
                  <h3>
                    <span className="qkv-dot" style={{ background: "#6fe3a3" }} /> Key
                  </h3>
                  <VectorGrid tokens={tokens} vectors={result.heads[safeHead].K} highlightIndex={safeFocus} />
                </div>
                <div className="qkv-block">
                  <h3>
                    <span className="qkv-dot" style={{ background: "#b38aff" }} /> Value
                  </h3>
                  <VectorGrid tokens={tokens} vectors={result.heads[safeHead].V} highlightIndex={safeFocus} />
                </div>
              </div>
            </div>
          </section>

          <section className="chapter">
            <div className="chapter-num">04</div>
            <h2>Attention scores</h2>
            <p>
              For every pair of tokens, take the dot product of one token&apos;s Query with the other&apos;s Key, scale it by{" "}
              <code className="mono">1/√{D_K}</code>, then run each row through softmax so it sums to 100%. That&apos;s the
              real formula: <code className="mono">softmax(QKᵀ / √d_k)</code>. The result is how much attention each token
              pays to every other token — brighter cells mean more attention.
            </p>
            <div className="head-selector">
              {Array.from({ length: MAX_HEADS }, (_, h) => (
                <button
                  key={h}
                  className={`head-chip ${safeHead === h ? "active" : ""}`}
                  style={safeHead === h ? { color: HEAD_COLORS[h], borderColor: HEAD_COLORS[h] } : undefined}
                  onClick={() => setHeadIndex(h)}
                >
                  Head {h + 1}
                </button>
              ))}
            </div>
            <div className="viz-card">
              <AttentionMatrix tokens={tokens} weights={result.heads[safeHead].weights} focusIndex={safeFocus} onFocus={setFocusIndex} />
            </div>
            <p>
              Here&apos;s the same row, focused on <b>&ldquo;{tokens[safeFocus]}&rdquo;</b> — line thickness and brightness
              show exactly how much of its attention goes to each token.
            </p>
            <div className="viz-card">
              <AttentionLines tokens={tokens} weights={result.heads[safeHead].weights} focusIndex={safeFocus} />
            </div>
            {tokens.filter((t) => t.toLowerCase() === tokens[safeFocus].toLowerCase()).length > 1 && (
              <div className="callout">
                Notice: every token spelled &ldquo;{tokens[safeFocus]}&rdquo; produces the <em>exact same</em> attention
                pattern, regardless of where it sits in the sentence — because their embeddings are identical. Real
                transformers add <b>positional encoding</b> specifically to break this symmetry, which this demo leaves out on
                purpose to keep the core mechanism clear.
              </div>
            )}
          </section>

          <section className="chapter">
            <div className="chapter-num">05</div>
            <h2>The weighted output</h2>
            <p>
              Each token&apos;s new representation is a blend of <em>every</em> token&apos;s Value vector, weighted by the
              attention scores above — <code className="mono">weights · V</code>. This is the actual output of the attention
              layer: every token has now &ldquo;looked around&rdquo; at the whole sentence and updated itself accordingly.
              Shown here with all {MAX_HEADS} heads&apos; outputs combined side by side, exactly as a real multi-head
              attention layer concatenates them.
            </p>
            <div className="viz-card">
              <VectorGrid tokens={tokens} vectors={result.combinedOutput} highlightIndex={safeFocus} />
            </div>
          </section>
        </>
      )}

      {tokens.length <= 1 && <p style={{ color: "#6d7893" }}>Type at least two words above to see attention at work.</p>}

      <footer className="outro">
        <p>
          <b style={{ color: "#e8ecf5" }}>What a real transformer adds on top of this:</b> positional encoding, many of these
          attention layers stacked with feedforward networks and residual connections in between, layer normalization, and —
          the part that actually takes the resources — weights learned from training on enormous amounts of real text instead
          of the fixed, deterministic ones used here. This page shows the mechanism at the center of all of it, honestly and
          completely computed, nothing faked.
        </p>
        <p>
          MIT licensed · <a href="https://github.com/Eddiegah/AttentionLab">source on GitHub</a>
        </p>
      </footer>
    </main>
  );
}
