"""
Hybrid retrieval over the knowledge base.

Design choice (see project brief, section 27): don't throw everything into
a pure vector database. For a small, structured, metadata-rich corpus like
this one, TF-IDF cosine similarity + explicit metadata filtering
(jurisdiction / category) beats an embedding-only approach — it's faster,
needs no external embedding API/network call, is fully deterministic for
demos, and is trivial to explain to judges. The retriever is written behind
a small interface (`Retriever.search`) so it can be swapped for a
Qdrant + sentence-transformer embedding pipeline later without touching the
rest of the app.

Confidence tiers (source_confidence) implement the "Source Confidence"
feature from the brief: official > secondary > unverified. Never phrased as
a numeric probability, since this is legal/regulatory content.
"""
import json
from dataclasses import dataclass
from typing import List, Optional

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.config import KNOWLEDGE_BASE_PATH, TOP_K, MIN_RELEVANCE_SCORE
from app.query_expansion import build_expanded_query

CONFIDENCE_RANK = {"official": 3, "secondary": 2, "unverified": 1}


@dataclass
class RetrievedDoc:
    doc: dict
    score: float
    why_relevant: str


class Retriever:
    def __init__(self, knowledge_base_path=KNOWLEDGE_BASE_PATH):
        with open(knowledge_base_path, "r", encoding="utf-8") as f:
            self.documents: List[dict] = json.load(f)

        self._corpus = [self._doc_to_text(d) for d in self.documents]
        self._vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
        self._matrix = self._vectorizer.fit_transform(self._corpus)

    @staticmethod
    def _doc_to_text(doc: dict) -> str:
        return " ".join([
            doc.get("text", ""),
            doc.get("topic", ""),
            doc.get("category", ""),
            doc.get("source", ""),
            doc.get("country", ""),
        ])

    def _apply_filters(
        self,
        candidates: List[int],
        countries: Optional[List[str]],
        category: Optional[str],
    ) -> List[int]:
        filtered = []
        for idx in candidates:
            doc = self.documents[idx]
            if countries:
                doc_countries = {doc.get("country", ""), doc.get("jurisdiction", "")}
                # "International" documents (e.g. WIPO) are relevant to every
                # country track, so never filter them out.
                if "International" not in doc_countries and not doc_countries.intersection(countries):
                    continue
            if category and category != "general":
                if doc.get("category") != category:
                    continue
            filtered.append(idx)
        return filtered

    def search(
        self,
        query: str,
        countries: Optional[List[str]] = None,
        category: Optional[str] = None,
        top_k: int = TOP_K,
    ) -> List[RetrievedDoc]:
        expanded_query = build_expanded_query(query)
        query_vec = self._vectorizer.transform([expanded_query])
        similarities = cosine_similarity(query_vec, self._matrix).flatten()

        ranked_idx = sorted(range(len(similarities)), key=lambda i: similarities[i], reverse=True)
        ranked_idx = self._apply_filters(ranked_idx, countries, category)

        # Re-rank: blend TF-IDF relevance with source-confidence tier so
        # official sources win ties over secondary/unverified ones.
        def sort_key(i):
            conf = CONFIDENCE_RANK.get(self.documents[i].get("confidence", "secondary"), 1)
            return (round(similarities[i], 3), conf)

        ranked_idx = sorted(ranked_idx, key=sort_key, reverse=True)

        results = []
        for idx in ranked_idx[:top_k]:
            score = float(similarities[idx])
            if score < MIN_RELEVANCE_SCORE:
                continue
            doc = self.documents[idx]
            results.append(
                RetrievedDoc(
                    doc=doc,
                    score=score,
                    why_relevant=self._explain(doc, query),
                )
            )
        return results

    @staticmethod
    def _explain(doc: dict, query: str) -> str:
        """Human-readable justification for the 'Why am I seeing this?' feature."""
        topic = doc.get("topic", "this topic")
        source = doc.get("source", "this source")
        category = doc.get("category", "").replace("_", " ")
        return (
            f"Retrieved from {source} because it directly addresses {topic}, "
            f"which is relevant to the {category or 'general'} aspect of your question."
        )


# Module-level singleton so the (small) TF-IDF index is only built once per process.
_retriever_instance: Optional[Retriever] = None


def get_retriever() -> Retriever:
    global _retriever_instance
    if _retriever_instance is None:
        _retriever_instance = Retriever()
    return _retriever_instance
