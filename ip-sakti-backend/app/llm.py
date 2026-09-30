"""
Answer generation layer.

Two modes:

1. LLM mode (OPENAI_API_KEY or GEMINI_API_KEY set): sends the user's query
   plus the retrieved evidence pack to the LLM with a strict system prompt
   that forbids answering outside the provided sources.

2. Fallback template mode (no API key — the default the project ships
   with): composes a grounded, readable answer directly from the retrieved
   documents using simple string templates. No hallucination is possible
   because every sentence is built from retrieved `doc["text"]` fields.

This means `/api/query` always returns a sensible, cited answer even with
zero external dependencies configured — important for a hackathon demo
that must not go down because an API key expired or a provider rate-limited
mid-presentation.
"""
from typing import List
from app.retrieval import RetrievedDoc
from app.config import (
    LLM_PROVIDER, OPENAI_API_KEY, OPENAI_MODEL, GEMINI_API_KEY, GEMINI_MODEL,
)

SYSTEM_PROMPT = """You are IP-SAKTI Sahayak, an IP and regulatory research navigator for \
Ayurveda innovators. You are NOT a lawyer, patent agent or regulator, and you must never \
claim an invention is definitely patentable or that a course of action is legally guaranteed \
to succeed.

Rules:
- Answer ONLY using the evidence provided below. If the evidence does not cover something, \
say so explicitly instead of guessing.
- Every factual claim must be traceable to one of the provided sources.
- Keep the tone practical: tell the user what to investigate next, not just what exists.
- Close by reminding the user this is research support, not legal advice.
"""


def _format_evidence(retrieved: List[RetrievedDoc]) -> str:
    lines = []
    for i, r in enumerate(retrieved, 1):
        d = r.doc
        lines.append(
            f"[{i}] Source: {d['source']} | Document: {d['document']} | "
            f"Country: {d['country']} | Category: {d['category']}\n{d['text']}"
        )
    return "\n\n".join(lines)


def _call_openai(query: str, retrieved: List[RetrievedDoc]) -> str:
    import openai  # imported lazily so the package is only required if actually used
    client = openai.OpenAI(api_key=OPENAI_API_KEY)
    evidence = _format_evidence(retrieved)
    resp = client.chat.completions.create(
        model=OPENAI_MODEL,
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": f"Question: {query}\n\nEvidence:\n{evidence}"},
        ],
        temperature=0.2,
        max_tokens=600,
    )
    return resp.choices[0].message.content.strip()


def _call_gemini(query: str, retrieved: List[RetrievedDoc]) -> str:
    import google.generativeai as genai  # lazy import
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel(GEMINI_MODEL, system_instruction=SYSTEM_PROMPT)
    evidence = _format_evidence(retrieved)
    resp = model.generate_content(f"Question: {query}\n\nEvidence:\n{evidence}")
    return resp.text.strip()


def _fallback_template_answer(query: str, category: str, countries: List[str], retrieved: List[RetrievedDoc]) -> str:
    if not retrieved:
        return (
            "No reliable source in the current knowledge base directly addresses this question. "
            "Rather than guess, IP-SAKTI recommends rephrasing your question, narrowing the "
            "jurisdiction, or consulting the official portals (IP India, WIPO, CDSCO/AYUSH, "
            "DPMA/EUIPO) directly."
        )

    country_list = ", ".join(countries) if countries else "the relevant jurisdiction"
    category_label = category.replace("_", " ")

    intro = (
        f"Based on {len(retrieved)} retrieved source(s), here is what is relevant to your "
        f"{category_label} question for {country_list}:\n"
    )

    bullets = []
    for r in retrieved:
        d = r.doc
        bullets.append(f"- **{d['source']} ({d['country']})** — {d['text']}")

    body = "\n".join(bullets)

    closing = (
        "\n\nThese points are starting references, not a determination of patentability, "
        "trademark availability or regulatory approval. Confirm each item against the official "
        "source before relying on it, and consult a qualified IP or regulatory professional "
        "before filing or launching."
    )
    return intro + "\n" + body + closing


def generate_answer(query: str, category: str, countries: List[str], retrieved: List[RetrievedDoc]) -> str:
    """Entry point used by main.py. Tries a real LLM if configured, otherwise
    falls back to the deterministic template composer."""
    provider = LLM_PROVIDER
    try:
        if provider in ("auto", "openai") and OPENAI_API_KEY:
            return _call_openai(query, retrieved)
        if provider in ("auto", "gemini") and GEMINI_API_KEY:
            return _call_gemini(query, retrieved)
    except Exception as exc:  # noqa: BLE001 — demo must never hard-crash on LLM failure
        fallback = _fallback_template_answer(query, category, countries, retrieved)
        return f"[LLM provider unavailable ({exc}); showing grounded fallback answer]\n\n{fallback}"

    return _fallback_template_answer(query, category, countries, retrieved)


def active_llm_mode() -> str:
    if LLM_PROVIDER in ("auto", "openai") and OPENAI_API_KEY:
        return "openai"
    if LLM_PROVIDER in ("auto", "gemini") and GEMINI_API_KEY:
        return "gemini"
    return "template_fallback"
