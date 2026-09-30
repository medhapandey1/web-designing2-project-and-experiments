# IP-SAKTI Sahayak — Backend

A multilingual, evidence-grounded IP & regulatory research navigator for
Ayurveda innovators. This is the FastAPI backend: query classification →
hybrid retrieval → cited, grounded answer → action roadmap.

It is built to **never fail your demo**: with zero configuration (no API
keys, no external services) every endpoint still returns a fully grounded,
cited answer using a deterministic template composer. Adding an
`OPENAI_API_KEY` or `GEMINI_API_KEY` upgrades answer fluency without
changing any other behavior.

## 1. Quick start

```bash
cd ip-sakti-backend
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env            # optional — edit to add an LLM key
uvicorn app.main:app --reload --port 8000
```

Open **http://localhost:8000/docs** for interactive Swagger UI, or
**http://localhost:8000/api/health** to confirm it's alive.

No API keys? No problem — leave `.env` untouched and everything still works
(see `app/llm.py`).

### Sanity-check the logic without installing FastAPI

If you just want to confirm the classification/retrieval/roadmap logic
works (e.g. while `pip install` is still running on a teammate's machine):

```bash
python3 test_logic.py
```

This exercises the full pipeline using only `scikit-learn` + `numpy`, no
web framework required.

## 2. Architecture

```
USER QUERY
   │
   ▼
Query Understanding  (app/classifier.py)
   │  → category: patent | trademark | regulation | traditional_knowledge | export | general
   │  → jurisdictions: India / Germany / International
   │  → language: en / hi (Devanagari detection)
   ▼
Query Expansion  (app/query_expansion.py)
   │  Ayurveda synonym map: "ashwagandha" ⇄ "withania somnifera", etc.
   ▼
Hybrid Retrieval  (app/retrieval.py)
   │  TF-IDF cosine similarity + metadata filtering (country / category)
   │  + source-confidence tiebreak (official > secondary > unverified)
   ▼
Answer Generation  (app/llm.py)
   │  OpenAI / Gemini if configured, else grounded template fallback
   ▼
Safety Layer  (app/safety.py)
   │  confidence badges + contextual warnings (never asserts legal outcomes)
   ▼
FINAL RESPONSE  (cited sources + actions + warnings + disclaimer)
```

Roadmap requests (`/api/roadmap`) run the same retrieval step once per
category × country to build a full cross-jurisdiction comparison, plus a
rule-based **Research Readiness Score** (never a "probability of getting a
patent" — see `app/roadmap.py` docstring for why).

### Why these design choices (for judges / your PPT)

- **Hybrid TF-IDF + metadata filtering, not pure vector search.** For a
  small, structured, metadata-rich corpus, this is faster, needs no
  external embedding API, and is fully deterministic for a live demo. Swap
  `app/retrieval.py` for Qdrant + sentence-transformers later without
  touching any other module — the `Retriever.search()` interface stays the
  same.
- **Rule-based classifier, not ML.** Instant, explainable to judges
  ("why did you classify this as patent?"), zero training data needed.
- **Answer generation degrades gracefully.** If the LLM provider is down,
  rate-limited, or simply not configured, `app/llm.py` falls back to a
  template composer built directly from retrieved `doc["text"]` — so the
  answer is still 100% grounded and the demo never shows an error screen.
- **Safety layer is separate from generation.** Confidence badges and
  warnings are computed independently of whatever composed the answer, so
  they apply consistently whether the LLM or the fallback wrote the text.

## 3. API reference

### `POST /api/query`
```json
{
  "query": "I want to launch an Ashwagandha wellness product in India and Germany",
  "jurisdictions": null,
  "category": null,
  "language": "auto"
}
```
`jurisdictions` and `category` are optional overrides — omit them and the
classifier auto-detects both. Returns `answer`, `sources` (with
`relevance_score`, `confidence`, `why_relevant`), `actions`, `warnings`,
and the standing `disclaimer`.

### `POST /api/roadmap`
```json
{
  "product": "Ashwagandha-based wellness formulation",
  "countries": ["India", "Germany"]
}
```
Returns a `CountryTrack` per country (patent / trademark /
traditional_knowledge / regulation source lists), an `action_checklist`,
and a `readiness_score` (0–100) with a per-item `readiness_breakdown`.

### `GET /api/sources?country=India&category=patent`
Browse the raw knowledge base — handy for your "IP/Research" team member to
verify what's indexed, and doubles as a lightweight admin view.

### `GET /api/history?limit=20`
Recent query log (SQLite-backed) — useful for a "recently asked" panel on
the frontend or for your testing/deployment lead to review demo runs.

### `GET /api/health`
Liveness + which LLM mode is active (`openai` / `gemini` /
`template_fallback`) + how many knowledge-base documents are loaded.

## 4. Extending the knowledge base

Add entries to `app/data/knowledge_base.json`. Each entry needs:

```json
{
  "id": "unique-id",
  "text": "The actual content, written in your own words — never copy-paste from a source verbatim.",
  "source": "IP India",
  "document": "Human-readable document name",
  "jurisdiction": "India",
  "country": "India",
  "category": "patent | trademark | regulation | traditional_knowledge | export",
  "topic": "short topic label",
  "authority": "Issuing authority",
  "date": "YYYY-MM-DD",
  "url": "official link",
  "section": "section reference",
  "confidence": "official | secondary | unverified"
}
```
The retriever rebuilds its TF-IDF index automatically on next process start
(it's a module-level singleton — restart the server after editing the JSON).

**Important (per project scope):** do not scrape or embed proprietary TKDL
data. Keep TKDL-related entries descriptive/navigational only (what it is,
how to request access) rather than reproducing indexed formulations.

## 5. What this backend deliberately does NOT do

- Does not call itself a lawyer, patent agent, or regulator, and never
  asserts an invention "is patentable" or a mark "is available" —
  see `SAFETY_DISCLAIMER` in `app/config.py` and `app/safety.py`.
- Does not replace TKDL, IP India, WIPO, CDSCO or AYUSH — it's a
  navigation layer that cites them.
- Does not attempt full authentication, payments, or multi-country
  coverage beyond India / Germany / International for this MVP — see
  `SUPPORTED_COUNTRIES` in `app/config.py` to extend later.

## 6. Suggested demo script (90 seconds)

1. `POST /api/query` with: *"I want to launch an Ashwagandha-based wellness
   product in India and Germany."* → show cited sources + "why relevant".
2. `POST /api/roadmap` with the same product + `["India", "Germany"]` →
   show the two-column country comparison and the readiness score.
3. `POST /api/query` with an out-of-scope question like *"What are the
   regulations in Mars?"* → show it honestly returns low-confidence /
   no-source warnings instead of hallucinating.
4. Mention: swap-in path to Qdrant + real embeddings + TKDL-authorized
   connector is designed in but intentionally out of scope for 48 hours.
