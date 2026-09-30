"""
Roadmap engine: turns a product + country list into a cross-jurisdiction
IP/regulatory research plan plus an explainable "Research Readiness Score".

Deliberately rule-based, not LLM-generated: the checklist steps and scoring
weights need to be predictable, auditable and identical for two users asking
about the same product, which an LLM cannot reliably guarantee. The brief
this was built from explicitly warns against calling this a "probability of
getting a patent" — it's a readiness/checklist score, not a legal prediction.
"""
from typing import List, Dict
from app.retrieval import get_retriever, RetrievedDoc
from app.config import SUPPORTED_COUNTRIES

BASE_CHECKLIST = [
    "Define the product precisely (active ingredient(s), form, intended use, target category)",
    "Conduct a prior-art / patent landscape search for the formulation or process",
    "Check traditional-knowledge relevance (e.g. TKDL-indexed Ayurveda use) for the ingredient",
    "Search proposed brand name(s) for trademark conflicts in each target country",
    "Identify the correct regulatory category (drug / cosmetic / food supplement) per country",
    "Review country-specific manufacturing, labelling and licensing requirements",
    "For each export market, confirm that domestic IP rights do not automatically extend abroad",
    "Consult a qualified IP professional and regulatory consultant before filing or launching",
]

CATEGORY_WEIGHTS = {
    "patent": 20,
    "trademark": 15,
    "traditional_knowledge": 15,
    "regulation": 20,
}

# A product description like "Ashwagandha wellness formulation" won't
# naturally contain the word "trademark" or "regulation" — but the roadmap
# still needs to surface those categories. We boost the query per-category
# with its own vocabulary before searching, since the category filter alone
# already guarantees topical relevance; this just helps the TF-IDF score
# clear the MIN_RELEVANCE_SCORE threshold.
CATEGORY_QUERY_BOOST = {
    "patent": "patent prior art novelty inventive step formulation",
    "trademark": "trademark brand name clearance search",
    "traditional_knowledge": "traditional knowledge TKDL prior use genetic resource",
    "regulation": "regulatory manufacturing labelling licensing compliance",
}


def _country_track(product: str, country: str) -> Dict[str, List[RetrievedDoc]]:
    retriever = get_retriever()
    track = {}
    for category, boost in CATEGORY_QUERY_BOOST.items():
        results = retriever.search(
            query=f"{product} {boost} {country}",
            countries=[country],
            category=category,
            top_k=3,
        )
        track[category] = results
    return track


def build_roadmap(product: str, countries: List[str]) -> Dict:
    countries = [c for c in countries if c in SUPPORTED_COUNTRIES] or ["India"]

    tracks = []
    readiness_breakdown = {}
    total_score = 0

    for country in countries:
        track = _country_track(product, country)
        tracks.append({"country": country, **track})

        for category, weight in CATEGORY_WEIGHTS.items():
            found = len(track[category]) > 0
            key = f"{country} — {category.replace('_', ' ')} sources found"
            readiness_breakdown[key] = found
            if found:
                total_score += weight // len(countries)

    # cap and normalize to 0–100
    readiness_score = min(100, round(total_score))

    checklist = list(BASE_CHECKLIST)
    if len(countries) > 1:
        checklist.insert(
            6,
            f"Compare requirements side by side across: {', '.join(countries)} "
            "before deciding a launch sequence",
        )

    return {
        "product": product,
        "tracks": tracks,
        "action_checklist": checklist,
        "readiness_score": readiness_score,
        "readiness_breakdown": readiness_breakdown,
    }
