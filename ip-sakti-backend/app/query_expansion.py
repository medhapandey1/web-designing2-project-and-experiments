"""
Query expansion for Ayurveda terminology.

A user searching "ashwagandha stress product" should also retrieve documents
that only mention "Withania somnifera" or "Rasayana". This module is a small,
easily-extended synonym map — swap for a proper thesaurus/embedding lookup
post-hackathon.
"""
from typing import List

SYNONYM_MAP = {
    "ashwagandha": ["withania somnifera", "indian ginseng", "rasayana"],
    "withania somnifera": ["ashwagandha"],
    "turmeric": ["curcuma longa", "curcumin", "haldi"],
    "curcuma longa": ["turmeric"],
    "tulsi": ["ocimum sanctum", "holy basil"],
    "holy basil": ["tulsi", "ocimum sanctum"],
    "brahmi": ["bacopa monnieri", "centella asiatica"],
    "neem": ["azadirachta indica"],
    "guggul": ["commiphora wightii", "commiphora mukul"],
    "triphala": ["amalaki", "bibhitaki", "haritaki"],
    "patent": ["patentability", "prior art", "novelty", "inventive step"],
    "trademark": ["brand name", "trade mark", "brand clearance"],
    "regulation": ["regulatory", "compliance", "licensing", "cdsco", "drug licence"],
    "traditional knowledge": ["tkdl", "prior art", "ayurveda knowledge"],
    "export": ["international launch", "cross-border", "overseas market"],
    "germany": ["eu", "european union", "dpma", "euipo"],
    "india": ["ip india", "cgpdtm"],
}


def expand_query(query: str) -> List[str]:
    """Return the original query plus any Ayurveda/IP synonym terms found in it."""
    lowered = query.lower()
    expansions: List[str] = [query]
    for term, synonyms in SYNONYM_MAP.items():
        if term in lowered:
            expansions.extend(synonyms)
    # de-duplicate while preserving order
    seen = set()
    unique = []
    for e in expansions:
        if e.lower() not in seen:
            seen.add(e.lower())
            unique.append(e)
    return unique


def build_expanded_query(query: str) -> str:
    """A single string combining the original query with expansion terms,
    suitable for feeding into TF-IDF / keyword search."""
    return " ".join(expand_query(query))
