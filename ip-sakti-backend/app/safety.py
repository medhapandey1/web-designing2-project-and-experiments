"""
Safety layer.

Two responsibilities:
1. Attach a source-confidence label to every retrieved document
   (official / secondary / unverified) so the UI can render the
   green/blue/yellow/red badge described in the project brief.
2. Generate contextual warnings — e.g. when confidence is low, when no
   sources were found at all, or when the query looks like it's asking
   for a definitive legal outcome ("will I get a patent") which the system
   must never assert.
"""
from typing import List
from app.retrieval import RetrievedDoc

CONFIDENCE_BADGE = {
    "official": "official government / WIPO source",
    "secondary": "secondary / compiled guidance — verify independently",
    "unverified": "unverified — treat with caution",
}

RISKY_PHRASES = [
    "will i get a patent", "guaranteed", "100% patentable", "definitely patentable",
    "am i legally allowed", "is it legal to", "will i win", "is this infringing",
]


def confidence_label(doc: dict) -> str:
    return CONFIDENCE_BADGE.get(doc.get("confidence", "secondary"), CONFIDENCE_BADGE["secondary"])


def build_warnings(query: str, retrieved: List[RetrievedDoc]) -> List[str]:
    warnings = []
    q_lower = query.lower()

    if not retrieved:
        warnings.append(
            "No sufficiently relevant source was found in the current knowledge base. "
            "Treat this as a gap to research manually rather than an authoritative answer."
        )

    if retrieved and all(r.score < 0.15 for r in retrieved):
        warnings.append(
            "Retrieved sources have low relevance confidence — consider rephrasing your "
            "question with more specific terms (e.g. the ingredient's botanical name, target "
            "country, or IP type)."
        )

    if any(phrase in q_lower for phrase in RISKY_PHRASES):
        warnings.append(
            "IP-SAKTI cannot confirm legal outcomes such as patent grant, infringement or "
            "guaranteed compliance. These determinations are made by the relevant patent "
            "office, trademark registry or regulator, typically with professional legal support."
        )

    unverified = [r for r in retrieved if r.doc.get("confidence") == "unverified"]
    if unverified:
        warnings.append(
            f"{len(unverified)} retrieved source(s) are unverified — cross-check these against "
            "an official source before relying on them."
        )

    return warnings
