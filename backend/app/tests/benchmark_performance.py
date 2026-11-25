import time
import statistics
import json
from io import BytesIO
from backend.app.services.llm_service import llm_service
from backend.app.services.nlp_service import nlp_service
from backend.app.services.speech_service import speech_service
from backend.app.services.recommendation_service import recommendation_service
from backend.app.db.session import SessionLocal
from backend.app.models import Interview, InterviewResponse

def benchmark_latency(func, n_runs=10):
    latencies = []
    for _ in range(n_runs):
        start = time.perf_counter()
        func()
        duration_ms = (time.perf_counter() - start) * 1000.0
        latencies.append(duration_ms)
    return {
        "p50_ms": round(statistics.median(latencies), 2),
        "p95_ms": round(sorted(latencies)[int(len(latencies) * 0.95)], 2),
        "min_ms": round(min(latencies), 2),
        "max_ms": round(max(latencies), 2),
        "mean_ms": round(statistics.mean(latencies), 2)
    }

def run_benchmarks():
    print("=== RUNNING INTERVIEW IQ SYSTEM BENCHMARKS ===")
    
    # 1. Question Generation Latency
    def test_question_gen():
        return llm_service.generate_contextual_question(
            target_role="Full Stack Engineer",
            difficulty="Medium",
            experience_level="Fresher",
            topic_hint="Virtual DOM and Reconciliation"
        )
    q_bench = benchmark_latency(test_question_gen, n_runs=15)
    print("1. Question Generation:", q_bench)

    # 2. Avatar Follow-up Synthesis Latency
    def test_followup_gen():
        return llm_service.generate_follow_up(
            question_text="Explain how the Virtual DOM works.",
            user_answer="The virtual dom keeps a lightweight copy of the browser dom in memory and updates it through reconciliation.",
            expected_concepts=["Virtual DOM", "Reconciliation", "Diffing Algorithm"],
            detected_concepts=["Virtual DOM", "Reconciliation"],
            missing_concepts=["Diffing Algorithm"],
            target_role="Full Stack Engineer"
        )
    fu_bench = benchmark_latency(test_followup_gen, n_runs=15)
    print("2. Follow-Up Synthesis:", fu_bench)

    # 3. Speech Audio & Pacing Analysis
    def test_speech_analysis():
        return speech_service.analyze_speech(
            transcript="Um, basically, we implemented Redis caching, uh, to minimize database query latency and prevent pool exhaustion.",
            audio_duration_seconds=6.5
        )
    speech_bench = benchmark_latency(test_speech_analysis, n_runs=20)
    print("3. Speech & Pacing Analysis:", speech_bench)

    # 4. Semantic NLP Analysis & Score Attribution
    def test_nlp_analysis():
        return nlp_service.analyze_answer(
            user_answer="The Virtual DOM is an in-memory representation of the browser DOM. React uses a reconciliation diffing algorithm to compute minimal patch sets.",
            question_text="Explain how the Virtual DOM in React works.",
            expected_concepts=["Virtual DOM", "Reconciliation", "Diffing Algorithm"],
            mode="hybrid_semantic"
        )
    nlp_bench = benchmark_latency(test_nlp_analysis, n_runs=20)
    print("4. Hybrid Semantic NLP Analysis:", nlp_bench)

    # 5. Career Recommendation Formula Calculation
    def test_recommendation_calc():
        return recommendation_service.get_recommendations(
            candidate_skills=["React", "Node.js", "JavaScript", "SQL", "Git", "Docker", "REST APIs"],
            interview_score=84.5
        )
    rec_bench = benchmark_latency(test_recommendation_calc, n_runs=20)
    print("5. Career Recommendation Engine:", rec_bench)

    # 6. Final Report Generation Latency
    from backend.app.api.reports import get_interview_report
    def test_report_gen():
        db = SessionLocal()
        try:
            intv = db.query(Interview).first()
            if intv:
                return get_interview_report(intv.id, db)
        finally:
            db.close()
    rep_bench = benchmark_latency(test_report_gen, n_runs=15)
    print("6. Final Report Generation:", rep_bench)

    # 7. Database Persistence & State Recovery Latency
    def test_db_persistence():
        db = SessionLocal()
        try:
            intv = db.query(Interview).first()
            if intv:
                responses = db.query(InterviewResponse).filter(InterviewResponse.interview_id == intv.id).all()
                _ = len(responses)
        finally:
            db.close()
    db_bench = benchmark_latency(test_db_persistence, n_runs=20)
    print("7. Database State Retrieval / Recovery:", db_bench)

    results = {
        "question_generation": q_bench,
        "follow_up_synthesis": fu_bench,
        "speech_analysis": speech_bench,
        "nlp_semantic_analysis": nlp_bench,
        "career_recommendations": rec_bench,
        "report_generation": rep_bench,
        "database_state_recovery": db_bench
    }

    import os
    output_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
    output_file = os.path.join(output_dir, "benchmark_results.json")
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)
    print(f"\nBenchmark results saved to {output_file}")

if __name__ == "__main__":
    run_benchmarks()
