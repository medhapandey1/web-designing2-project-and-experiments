"""
IP-SAKTI Sahayak — configuration.

All tunables live here so the rest of the codebase never hardcodes
magic numbers or environment lookups.
"""
import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
KNOWLEDGE_BASE_PATH = DATA_DIR / "knowledge_base.json"

# SQLite file used to log queries + power the /api/history endpoint.
# Swap for Postgres later by changing this URL and using an ORM session
# (the querying code in database.py is isolated for exactly that reason).
DB_PATH = BASE_DIR / "ip_sakti.db"

# --- LLM configuration -----------------------------------------------
# The backend works with ZERO api key configured: it falls back to a
# deterministic, template-based answer composer that is still fully
# grounded in retrieved sources (see app/llm.py). This means the demo
# never breaks even if the LLM provider is down or rate-limited.
#
# Set one of these environment variables to enable real generation:
#   OPENAI_API_KEY=sk-...
#   GEMINI_API_KEY=...
LLM_PROVIDER = os.getenv("IP_SAKTI_LLM_PROVIDER", "auto")  # auto|openai|gemini|none
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
OPENAI_MODEL = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-1.5-flash")

# --- Retrieval configuration -------------------------------------------
TOP_K = int(os.getenv("IP_SAKTI_TOP_K", "5"))
MIN_RELEVANCE_SCORE = float(os.getenv("IP_SAKTI_MIN_SCORE", "0.05"))

# --- Supported jurisdictions for the hackathon MVP ----------------------
SUPPORTED_COUNTRIES = ["India", "Germany", "International"]

# --- Safety / disclaimer text -------------------------------------------
SAFETY_DISCLAIMER = (
    "IP-SAKTI Sahayak is an IP and regulatory information navigator, not a "
    "lawyer, patent agent, regulatory authority or government representative. "
    "It does not determine patentability or provide legal advice. Always "
    "confirm findings against the official source and consult a qualified "
    "IP or regulatory professional before taking action."
)

CORS_ORIGINS = os.getenv("IP_SAKTI_CORS_ORIGINS", "*").split(",")
