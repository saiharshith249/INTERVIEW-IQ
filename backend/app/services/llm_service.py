import os
import json
import logging
import urllib.request
import urllib.error
from typing import List, Optional, Dict, Any
from ..config import settings

logger = logging.getLogger(__name__)

# Heuristic Knowledge Base for Dynamic Question and Follow-up Synthesis
ROLE_INTERVIEW_BLUEPRINTS = {
    "Full Stack Engineer": {
        "core_topics": ["Component Lifecycle & Rendering", "State Management & Reconciliation", "REST & GraphQL API Architecture", "Database Indexing & Query Latency", "Authentication & JWT/OAuth Security", "CI/CD & Containerization"],
        "tradeoffs": ["Client-side vs Server-side rendering", "SQL relational constraints vs NoSQL horizontal partitioning", "Monolith simplicity vs Microservices fault tolerance", "Optimistic UI updates vs Strict synchronization"],
        "follow_up_patterns": [
            "In your solution, what happens if the network connection drops between client and server mid-request?",
            "How would you optimize this implementation to achieve sub-100ms response times under 5,000 requests per second?",
            "You mentioned using {concept}. What specific trade-offs led you to choose that over traditional alternatives?",
            "How would you handle database migration and schema backward-compatibility for this architecture?",
            "Could you explain the rollback and observability strategy if this deployment introduces a regression in production?"
        ]
    },
    "Frontend Engineer": {
        "core_topics": ["Virtual DOM Diffing & Reconciliation", "Core Web Vitals (LCP, INP, CLS)", "CSS Architecture & Container Queries", "Web Workers & Non-blocking Main Thread", "Accessibility (WCAG 2.1 AA)"],
        "tradeoffs": ["Bundle size vs runtime capability", "Controlled vs uncontrolled form inputs", "CSS-in-JS runtime overhead vs utility CSS", "Client state caching vs server cache invalidation"],
        "follow_up_patterns": [
            "How would you prevent expensive re-renders in this component hierarchy without causing memory leaks?",
            "How does this implementation impact Core Web Vitals, specifically Largest Contentful Paint (LCP) and Interaction to Next Paint (INP)?",
            "What accessibility considerations would you enforce for screen-reader and keyboard-only navigation here?",
            "How would you test this component across edge devices with constrained CPU and cellular bandwidth?"
        ]
    },
    "Backend Engineer": {
        "core_topics": ["High-throughput Concurrency & Event Loops", "Database Normalization & ACID vs BASE", "Distributed Caching (Redis/Memcached)", "Rate Limiting & Token Bucket Algorithms", "Idempotent API Design"],
        "tradeoffs": ["Synchronous HTTP vs Asynchronous message queues (Kafka/RabbitMQ)", "Pessimistic locking vs Optimistic concurrency control", "Connection pooling vs serverless scale-to-zero", "Read replicas vs sharding"],
        "follow_up_patterns": [
            "How do you ensure idempotency for financial or order processing transactions if duplicate requests arrive concurrently?",
            "If the primary database fails over, how does your cache layer prevent a thundering herd (cache stampede) on the replica?",
            "What index structure (B-tree, Hash, GIN) would you choose for this query workload and why?",
            "How do you detect and handle deadlocks in high-frequency concurrent updates?"
        ]
    },
    "AI / ML Engineer": {
        "core_topics": ["Model Quantization & Tensor Optimization", "Vector Databases & Semantic Search", "Overfitting Prevention & Regularization", "Transformer Attention Mechanisms", "MLOps & Drift Detection"],
        "tradeoffs": ["High accuracy with massive parameters vs low-latency edge inference", "Cosine similarity vs Dot product vs Euclidean distance in high-dimensional embeddings", "Retrieval-Augmented Generation (RAG) vs Full Model Fine-tuning", "Batch processing vs Real-time streaming inference"],
        "follow_up_patterns": [
            "How do you monitor and handle covariate shift or concept drift once this model is deployed in production?",
            "If latency SLA is strict (under 50ms), what quantization or pruning techniques would you apply?",
            "How do you evaluate retrieval precision and recall in this vector search pipeline against hallucinations?",
            "What data validation pipeline ensures no training-serving skew occurs in your feature store?"
        ]
    },
    "Data Analyst": {
        "core_topics": ["Complex SQL Window Functions", "Data Modeling (Star vs Snowflake Schemas)", "ETL/ELT Pipeline Orchestration", "Statistical Significance & A/B Testing", "Cohort Retention Analysis"],
        "tradeoffs": ["Columnar storage (Parquet/Snowflake) vs Row-oriented OLTP", "Pre-aggregated rollup tables vs On-the-fly analytics", "Type I vs Type II errors in hypothesis testing"],
        "follow_up_patterns": [
            "How would you design a window function query to calculate a 7-day rolling active user metric across 100M rows efficiently?",
            "If your A/B test shows statistically significant conversion gain but sample ratio mismatch (SRM) is detected, what is your diagnosis?",
            "How do you handle late-arriving dimensions in your data warehouse without corrupting historical reporting?"
        ]
    }
}

class LLMService:
    def __init__(self):
        self.provider = settings.LLM_PROVIDER
        self.gemini_key = settings.GEMINI_API_KEY or os.getenv("GEMINI_API_KEY", "")
        self.openai_key = settings.OPENAI_API_KEY or os.getenv("OPENAI_API_KEY", "")

    def _call_gemini_api(self, prompt: str) -> Optional[str]:
        if not self.gemini_key:
            return None
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key={self.gemini_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"temperature": 0.4, "maxOutputTokens": 300}
        }
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"}
            )
            with urllib.request.urlopen(req, timeout=5) as response:
                result = json.loads(response.read().decode("utf-8"))
                return result["candidates"][0]["content"]["parts"][0]["text"].strip()
        except Exception as e:
            logger.warning(f"Gemini API call failed, falling back to heuristic: {e}")
            return None

    def _call_openai_api(self, prompt: str) -> Optional[str]:
        if not self.openai_key:
            return None
        url = "https://api.openai.com/v1/chat/completions"
        payload = {
            "model": "gpt-4o-mini",
            "messages": [
                {"role": "system", "content": "You are a senior technical interviewer conducting an engineering interview. Keep responses concise, incisive, and professional."},
                {"role": "user", "content": prompt}
            ],
            "temperature": 0.4,
            "max_tokens": 250
        }
        try:
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={
                    "Content-Type": "application/json",
                    "Authorization": f"Bearer {self.openai_key}"
                }
            )
            with urllib.request.urlopen(req, timeout=5) as response:
                result = json.loads(response.read().decode("utf-8"))
                return result["choices"][0]["message"]["content"].strip()
        except Exception as e:
            logger.warning(f"OpenAI API call failed, falling back to heuristic: {e}")
            return None

    def generate_follow_up(
        self,
        question_text: str,
        user_answer: str,
        expected_concepts: List[str],
        detected_concepts: List[str],
        missing_concepts: List[str],
        target_role: str = "Full Stack Engineer"
    ) -> Dict[str, Any]:
        """
        Dynamically synthesize a probing follow-up question based on what the candidate
        said and what critical engineering concepts they omitted.
        """
        prompt = (
            f"You are Dr. Sarah Lin, Lead Technical Architect conducting an interview for a {target_role} position.\n"
            f"Original Question: \"{question_text}\"\n"
            f"Candidate Answer: \"{user_answer}\"\n"
            f"Key Concepts Detected: {', '.join(detected_concepts) if detected_concepts else 'None'}\n"
            f"Omitted Concepts: {', '.join(missing_concepts) if missing_concepts else 'None'}\n\n"
            f"Generate ONE concise, natural follow-up question that directly probes the candidate's answer, "
            f"asks for deeper technical justification, or asks how their solution handles scalability or edge cases. "
            f"Do not include greeting or commentary, only the single question sentence."
        )

        # 1. Try LLM if configured
        generated_text = None
        source = "heuristic"
        if self.gemini_key and (self.provider in ("auto", "gemini")):
            generated_text = self._call_gemini_api(prompt)
            if generated_text:
                source = "gemini-1.5-flash"
        elif self.openai_key and (self.provider in ("auto", "openai")):
            generated_text = self._call_openai_api(prompt)
            if generated_text:
                source = "gpt-4o-mini"

        # 2. Intelligent Heuristic Fallback
        if not generated_text:
            role_meta = ROLE_INTERVIEW_BLUEPRINTS.get(target_role, ROLE_INTERVIEW_BLUEPRINTS["Full Stack Engineer"])
            if missing_concepts:
                missed = missing_concepts[0]
                generated_text = (
                    f"You walked through the core flow well, but how would you address {missed} "
                    f"and ensure system stability under high concurrent load?"
                )
            elif detected_concepts:
                top_concept = detected_concepts[0]
                generated_text = (
                    f"You mentioned {top_concept}. What specific trade-offs or failure modes "
                    f"have you encountered when implementing this in a production environment?"
                )
            else:
                generated_text = (
                    "Could you walk me through the step-by-step diagnostic workflow you would follow "
                    "if this solution experienced unexpected latency spikes in production?"
                )
            source = "heuristic_engine"

        # Clean formatting
        generated_text = generated_text.strip().replace('"', '')

        return {
            "follow_up_question": generated_text,
            "provider_source": source,
            "target_role": target_role,
            "context_addressed": missing_concepts[0] if missing_concepts else (detected_concepts[0] if detected_concepts else "general_architecture")
        }

    def generate_contextual_question(
        self,
        target_role: str,
        difficulty: str = "Medium",
        experience_level: str = "Fresher",
        topic_hint: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Dynamically synthesize a fresh technical interview question tailored to role and difficulty.
        """
        prompt = (
            f"Generate a rigorous, professional technical interview question for a {difficulty}-level {target_role} ({experience_level}).\n"
            f"Topic focus: {topic_hint or 'core systems and modern engineering practices'}.\n"
            f"Return JSON strictly with fields: question, category, expected_concepts (list of 3-5 strings), and reference_answer."
        )

        if self.gemini_key and (self.provider in ("auto", "gemini")):
            res = self._call_gemini_api(prompt)
            if res:
                try:
                    # Clean json markdown if present
                    clean = res.replace("```json", "").replace("```", "").strip()
                    parsed = json.loads(clean)
                    parsed["source"] = "gemini-1.5-flash"
                    return parsed
                except Exception:
                    pass

        # Robust Heuristic Generation
        role_meta = ROLE_INTERVIEW_BLUEPRINTS.get(target_role, ROLE_INTERVIEW_BLUEPRINTS["Full Stack Engineer"])
        import random
        topic = topic_hint or random.choice(role_meta["core_topics"])
        tradeoff = random.choice(role_meta["tradeoffs"])

        question_text = (
            f"In a modern high-scale system, how do you approach {topic}? "
            f"Specifically, explain how you navigate the trade-off between {tradeoff}."
        )

        expected = [topic.split()[0], "Latency", "Scalability", "Error Handling"]

        return {
            "question": question_text,
            "category": f"{target_role} Architecture",
            "difficulty": difficulty,
            "expected_concepts": expected,
            "reference_answer": (
                f"A comprehensive answer outlines the architecture for {topic}, evaluates {tradeoff}, "
                f"and defines clear metrics for throughput, fault tolerance, and observability."
            ),
            "source": "heuristic_engine"
        }

llm_service = LLMService()

