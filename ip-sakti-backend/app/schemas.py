"""Pydantic models for request/response validation."""
from typing import List, Optional
from pydantic import BaseModel, Field


class SourceCard(BaseModel):
    source: str
    document: str
    jurisdiction: str
    country: str
    category: str
    section: Optional[str] = ""
    authority: str
    date: Optional[str] = ""
    url: Optional[str] = ""
    confidence: str  # official | secondary | unverified
    snippet: str
    relevance_score: float
    why_relevant: str


class QueryRequest(BaseModel):
    query: str = Field(..., min_length=3, description="Natural-language IP/regulatory question")
    jurisdictions: Optional[List[str]] = Field(
        default=None,
        description="Optional filter, e.g. ['India'], ['India','Germany']. Omit for auto-detect.",
    )
    category: Optional[str] = Field(
        default=None,
        description="Optional override: patent | trademark | regulation | traditional_knowledge | export | general",
    )
    language: Optional[str] = Field(default="auto", description="'en', 'hi', or 'auto'")


class QueryResponse(BaseModel):
    query: str
    detected_language: str
    category: str
    jurisdictions: List[str]
    answer: str
    sources: List[SourceCard]
    actions: List[str]
    warnings: List[str]
    disclaimer: str


class RoadmapRequest(BaseModel):
    product: str = Field(..., description="Short product description, e.g. 'Ashwagandha wellness formulation'")
    countries: List[str] = Field(..., description="e.g. ['India', 'Germany']")
    product_category: Optional[str] = Field(
        default=None, description="medicine | cosmetic | food_supplement | other"
    )
    needs: Optional[List[str]] = Field(
        default=None,
        description="Subset of ['ip_protection','patent_landscape','trademark','regulatory_pathway']",
    )


class CountryTrack(BaseModel):
    country: str
    patent: List[SourceCard]
    trademark: List[SourceCard]
    traditional_knowledge: List[SourceCard]
    regulation: List[SourceCard]


class RoadmapResponse(BaseModel):
    product: str
    tracks: List[CountryTrack]
    action_checklist: List[str]
    readiness_score: int
    readiness_breakdown: dict
    disclaimer: str


class HealthResponse(BaseModel):
    status: str
    knowledge_base_documents: int
    llm_mode: str
