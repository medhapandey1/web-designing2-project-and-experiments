"""
Minimal SQLite persistence for query history / audit trail.

Kept as raw sqlite3 (no ORM) deliberately: it's zero-dependency, works
out of the box on any machine with Python installed, and is trivial to
swap for SQLAlchemy + Postgres later since all access goes through the
three functions below.
"""
import sqlite3
import json
from datetime import datetime, timezone
from contextlib import contextmanager
from app.config import DB_PATH

SCHEMA = """
CREATE TABLE IF NOT EXISTS query_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    query TEXT NOT NULL,
    category TEXT,
    countries TEXT,
    num_sources INTEGER,
    created_at TEXT NOT NULL
);
"""


@contextmanager
def get_conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    finally:
        conn.close()


def init_db():
    with get_conn() as conn:
        conn.execute(SCHEMA)


def log_query(query: str, category: str, countries: list, num_sources: int):
    with get_conn() as conn:
        conn.execute(
            "INSERT INTO query_log (query, category, countries, num_sources, created_at) "
            "VALUES (?, ?, ?, ?, ?)",
            (
                query,
                category,
                json.dumps(countries),
                num_sources,
                datetime.now(timezone.utc).isoformat(),
            ),
        )


def get_recent_queries(limit: int = 20):
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT query, category, countries, num_sources, created_at "
            "FROM query_log ORDER BY id DESC LIMIT ?",
            (limit,),
        ).fetchall()
        return [
            {
                "query": r["query"],
                "category": r["category"],
                "countries": json.loads(r["countries"]),
                "num_sources": r["num_sources"],
                "created_at": r["created_at"],
            }
            for r in rows
        ]
