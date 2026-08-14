<div align="center">

# 🔎 AttentionLab

### Not a diagram. The actual math, computed on whatever you type.

Every modern LLM — Claude, GPT, Gemini, all of them — is built on one mechanism: scaled dot-product self-attention. This page doesn't illustrate it. It **computes it live**, on your sentence, in your browser, with real matrix multiplications you can watch happen.

### 🔴 [**Try it → eddiegah.github.io/AttentionLab**](https://eddiegah.github.io/AttentionLab/)

[![Live](https://img.shields.io/badge/demo-live-brightgreen?style=flat-square)](https://eddiegah.github.io/AttentionLab/)
[![Math](https://img.shields.io/badge/math-real%20scaled%20dot--product%20attention-1f6feb?style=flat-square)](https://arxiv.org/abs/1706.03762)
[![Stack](https://img.shields.io/badge/stack-Next.js%20%2B%20TypeScript-000000?style=flat-square&logo=next.js&logoColor=white)](#how-its-built)
[![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222?style=flat-square&logo=github)](https://pages.github.com/)
[![License: MIT](https://img.shields.io/badge/license-MIT-yellow?style=flat-square)](LICENSE)

</div>

---

Type any sentence and watch it get tokenized, embedded, projected into Query/Key/Value vectors, and turned into a real attention weight matrix — `softmax(QKᵀ / √d_k)`, the actual formula from *Attention Is All You Need* (Vaswani et al., 2017) — step by step, with every number genuinely computed, not pulled from a pre-rendered example.

## ⚡ What's real, and what's honestly simplified

**Real:** the tokenization, the embedding lookup, the Query/Key/Value projections, the dot products, the `1/√d_k` scaling, the softmax, the weighted sum of Values, the 4-head multi-head concatenation — all genuine matrix math, computed fresh for whatever you type.

**Simplified, and disclosed directly on the page:**
- **Embeddings are deterministic, not learned.** A real model learns embeddings from massive text corpora — that's *why* "king" and "queen" end up near each other in vector space. Here, each word maps to a fixed, seeded vector with no learned meaning. The lesson is how attention *combines* vectors, not where they come from.
- **Projection weights (Wq/Wk/Wv) are fixed, not trained.** Real ones come from gradient descent on huge datasets — a genuinely different, much larger project.
- **No positional encoding.** Which means two instances of the same word produce *identical* attention patterns regardless of where they sit in the sentence — the page points this out directly and explains why real transformers add positional encoding specifically to fix it.
- **Word-level tokens, not subwords.** Real tokenizers (BPE/WordPiece) split words into pieces; this demo keeps whole words to keep the visualization legible.

## 🛠 How it's built

| Piece | What's doing the work |
|---|---|
| Attention math | Hand-written TypeScript — matmul, transpose, softmax, scaled dot-product attention, multi-head concatenation — zero ML framework dependency |
| Embeddings | Deterministic seeded vectors (`lib/embeddings.ts`) — same word, same vector, every time |
| Visualization | Plain SVG — an attention-weight heatmap and an interactive connection-line diagram, both driven by the live computed values |
| Framework | Next.js, built as a static export |
| Hosting | GitHub Pages, auto-deployed by GitHub Actions on every push to `main` |

## 🚀 Running it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3050`.

## 📦 Deploying your own copy

Push to `main` — `.github/workflows/deploy.yml` builds the static export and publishes it to GitHub Pages automatically. Pages just needs to be switched on once in the repo settings with source **GitHub Actions**.

## 📄 License

MIT — see [LICENSE](LICENSE).

