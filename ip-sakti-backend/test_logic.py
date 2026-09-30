"""
Quick smoke test for the core pipeline (classification -> retrieval ->
answer -> safety -> roadmap) that does NOT require fastapi/uvicorn to be
installed. Useful to sanity-check the logic in an environment where you
can't install the full web stack, and as a template for real pytest tests.

Run: python3 test_logic.py
"""
from app.classifier import classify_category, classify_countries, detect_language
from app.retrieval import get_retriever
from app.llm import generate_answer, active_llm_mode
from app.safety import build_warnings
from app.roadmap import build_roadmap

TEST_QUERIES = [
    "I want to launch an Ashwagandha-based wellness product in India and Germany.",
    "Can I patent an Ashwagandha formulation?",
    "How do I check whether my Ayurveda brand name is available?",
    "What should I investigate before manufacturing an Ayurvedic product in India?",
    "What should I investigate before entering Germany?",
    "What are the regulations in Mars?",
]


def run_query(q: str):
    print("=" * 80)
    print("QUERY:", q)
    category = classify_category(q)
    countries = classify_countries(q)
    language = detect_language(q)
    print(f"-> category={category} countries={countries} language={language}")

    retriever = get_retriever()
    retrieved = retriever.search(q, countries=countries, category=category)
    print(f"-> {len(retrieved)} source(s) retrieved (LLM mode: {active_llm_mode()})")
    for r in retrieved:
        print(f"   [{r.score:.3f}] {r.doc['source']} :: {r.doc['document']}")

    answer = generate_answer(q, category, countries, retrieved)
    warnings = build_warnings(q, retrieved)

    print("\nANSWER:\n", answer[:500], "..." if len(answer) > 500 else "")
    if warnings:
        print("\nWARNINGS:")
        for w in warnings:
            print("  -", w)


def run_roadmap():
    print("=" * 80)
    print("ROADMAP TEST: Ashwagandha formulation, India + Germany")
    result = build_roadmap("Ashwagandha-based wellness formulation", ["India", "Germany"])
    print("Readiness score:", result["readiness_score"], "/ 100")
    for k, v in result["readiness_breakdown"].items():
        print(f"  {'✅' if v else '⬜'} {k}")
    print("\nAction checklist:")
    for i, step in enumerate(result["action_checklist"], 1):
        print(f"  {i}. {step}")
    for track in result["tracks"]:
        print(f"\n-- {track['country']} --")
        for cat in ["patent", "trademark", "traditional_knowledge", "regulation"]:
            print(f"   {cat}: {len(track[cat])} source(s)")


if __name__ == "__main__":
    for q in TEST_QUERIES:
        run_query(q)
    print()
    run_roadmap()
    print("\nAll smoke tests completed without errors.")
