"""
Query classification: decide which IP/regulatory category a question belongs to,
and which jurisdictions it's asking about.

Kept rule-based (keyword scoring) rather than ML-based on purpose: it is
instant, needs no training data or GPU, is fully explainable to judges
("why did you classify this as patent?"), and is trivial to extend by
adding keywords. This is exactly the kind of component a hackathon team
should NOT over-engineer.
"""
import re
from typing import List, Tuple

CATEGORY_KEYWORDS = {
    "patent": [
        "patent", "patentable", "patentability", "prior art", "novelty",
        "inventive step", "ipc", "pct", "invention", "formulation patent",
        "claim", "patentscope",
    ],
    "trademark": [
        "trademark", "trade mark", "brand name", "brand", "logo",
        "trade name", "brand clearance", "brand database",
    ],
    "traditional_knowledge": [
        "traditional knowledge", "tkdl", "ayurveda knowledge", "prior use",
        "folk", "indigenous knowledge", "genetic resource",
    ],
    "regulation": [
        "regulation", "regulatory", "cdsco", "ayush", "license", "licence",
        "manufacturing", "labelling", "labeling", "gmp", "compliance",
        "drug rules", "cosmetic rules", "food supplement", "approval",
    ],
    "export": [
        "export", "launch abroad", "international market", "overseas",
        "sell in", "expand to", "foreign market",
    ],
}

COUNTRY_KEYWORDS = {
    "India": ["india", "indian", "bharat", "cgpdtm", "cdsco", "ayush", "tkdl"],
    "Germany": ["germany", "german", "deutschland", "dpma", "eu ", " eu", "european union", "euipo"],
    "International": ["wipo", "international", "global", "worldwide", "patentscope"],
}


def _score_keywords(text: str, keyword_map: dict) -> List[Tuple[str, int]]:
    text_l = f" {text.lower()} "
    scores = []
    for label, keywords in keyword_map.items():
        score = 0
        for kw in keywords:
            if kw in text_l:
                score += 1
        if score > 0:
            scores.append((label, score))
    return sorted(scores, key=lambda x: x[1], reverse=True)


def classify_category(query: str) -> str:
    scores = _score_keywords(query, CATEGORY_KEYWORDS)
    if not scores:
        return "general"
    return scores[0][0]


def classify_countries(query: str) -> List[str]:
    scores = _score_keywords(query, COUNTRY_KEYWORDS)
    if not scores:
        # default: most IP journeys for an Indian Ayurveda innovator start in India
        return ["India"]
    return [label for label, _ in scores]


def detect_language(query: str) -> str:
    """Very lightweight Hindi/English detection via Devanagari Unicode range."""
    if re.search(r"[\u0900-\u097F]", query):
        return "hi"
    return "en"
