"""
IP-SAKTI Sahayak — FastAPI backend entrypoint.

Run locally:
    uvicorn app.main:app --reload --port 8000

Then open http://localhost:8000/docs for interactive Swagger UI.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.config import CORS_ORIGINS, SAFETY_DISCLAIMER
from app.schemas import (
    QueryRequest, QueryResponse, SourceCard,
    RoadmapRequest, RoadmapResponse, CountryTrack,
    HealthResponse,
)
from app.classifier import classify_category, classify_countries, detect_language
from app.retrieval import get_retriever
from app.llm import generate_answer, active_llm_mode
from app.safety import confidence_label, build_warnings
from app.roadmap import build_roadmap
from app import database

app = FastAPI(
    title="IP-SAKTI Sahayak API",
    description=(
        "Multilingual, evidence-grounded IP & regulatory research navigator for "
        "Ayurveda innovators. Not a lawyer, patent agent, regulator or replacement "
        "for TKDL, IP India, WIPO or CDSCO/AYUSH — this is the navigation layer "
        "across them."
    ),
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    database.init_db()
    # Warm up the TF-IDF index once at boot rather than on first request.
    get_retriever()


def _to_source_card(retrieved_doc) -> SourceCard:
    d = retrieved_doc.doc
    return SourceCard(
        source=d["source"],
        document=d["document"],
        jurisdiction=d["jurisdiction"],
        country=d["country"],
        category=d["category"],
        section=d.get("section", ""),
        authority=d.get("authority", ""),
        date=d.get("date", ""),
        url=d.get("url", ""),
        confidence=confidence_label(d),
        snippet=d["text"],
        relevance_score=round(retrieved_doc.score, 4),
        why_relevant=retrieved_doc.why_relevant,
    )


@app.get("/api/health", response_model=HealthResponse)
def health():
    retriever = get_retriever()
    return HealthResponse(
        status="ok",
        knowledge_base_documents=len(retriever.documents),
        llm_mode=active_llm_mode(),
    )


@app.post("/api/query", response_model=QueryResponse)
def query(req: QueryRequest):
    if not req.query or not req.query.strip():
        raise HTTPException(status_code=400, detail="query must not be empty")

    language = detect_language(req.query) if req.language in (None, "auto") else req.language
    category = req.category or classify_category(req.query)
    countries = req.jurisdictions or classify_countries(req.query)

    retriever = get_retriever()
    retrieved = retriever.search(req.query, countries=countries, category=category)

    answer = generate_answer(req.query, category, countries, retrieved)
    warnings = build_warnings(req.query, retrieved)
    sources = [_to_source_card(r) for r in retrieved]

    actions = [
        "Cross-check each cited source against its official link before relying on it.",
        f"Narrow further by confirming your target product category (drug / cosmetic / "
        f"food supplement) for: {', '.join(countries)}.",
        "If proceeding, consult a qualified IP or regulatory professional.",
    ]

    database.log_query(req.query, category, countries, len(sources))

    return QueryResponse(
        query=req.query,
        detected_language=language,
        category=category,
        jurisdictions=countries,
        answer=answer,
        sources=sources,
        actions=actions,
        warnings=warnings,
        disclaimer=SAFETY_DISCLAIMER,
    )


@app.post("/api/roadmap", response_model=RoadmapResponse)
def roadmap(req: RoadmapRequest):
    if not req.countries:
        raise HTTPException(status_code=400, detail="countries must not be empty")

    result = build_roadmap(req.product, req.countries)

    tracks = [
        CountryTrack(
            country=t["country"],
            patent=[_to_source_card(r) for r in t["patent"]],
            trademark=[_to_source_card(r) for r in t["trademark"]],
            traditional_knowledge=[_to_source_card(r) for r in t["traditional_knowledge"]],
            regulation=[_to_source_card(r) for r in t["regulation"]],
        )
        for t in result["tracks"]
    ]

    return RoadmapResponse(
        product=result["product"],
        tracks=tracks,
        action_checklist=result["action_checklist"],
        readiness_score=result["readiness_score"],
        readiness_breakdown=result["readiness_breakdown"],
        disclaimer=SAFETY_DISCLAIMER,
    )


@app.get("/api/sources")
def list_sources(country: str = None, category: str = None):
    """Browse the raw knowledge base — useful for the 'IP/Research' team
    member to sanity-check what's indexed, and for a simple admin view."""
    retriever = get_retriever()
    docs = retriever.documents
    if country:
        docs = [d for d in docs if d["country"] == country or d["country"] == "International"]
    if category:
        docs = [d for d in docs if d["category"] == category]
    return {"count": len(docs), "sources": docs}


@app.get("/api/history")
def history(limit: int = 20):
    return {"recent_queries": database.get_recent_queries(limit)}


@app.get("/")
def root():
    return {
        "name": "IP-SAKTI Sahayak API",
        "docs": "/docs",
        "endpoints": ["/api/query", "/api/roadmap", "/api/sources", "/api/history", "/api/health"],
    }
