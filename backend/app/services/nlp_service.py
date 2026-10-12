import re
import math
from collections import Counter

STOPWORDS = {
    'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', 'your', 'yours', 
    'he', 'him', 'his', 'she', 'her', 'it', 'its', 'they', 'them', 'their', 'what', 'which', 
    'who', 'whom', 'this', 'that', 'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 
    'been', 'being', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 
    'the', 'and', 'but', 'if', 'or', 'because', 'as', 'until', 'while', 'of', 'at', 'by', 'for', 
    'with', 'about', 'against', 'between', 'into', 'through', 'during', 'before', 'after', 'above', 
    'below', 'to', 'from', 'up', 'down', 'in', 'out', 'on', 'off', 'over', 'under', 'again', 
    'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all', 'any', 
    'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not', 'only', 
    'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 'don', 'should', 'now'
}

def tokenize(text: str) -> list:
    cleaned = re.sub(r'[^a-zA-Z0-9\s\-_]', ' ', text.lower())
    tokens = [t.strip() for t in cleaned.split() if len(t.strip()) > 1]
    return tokens

def get_term_frequencies(tokens: list) -> Counter:
    filtered = [t for t in tokens if t not in STOPWORDS]
    return Counter(filtered)

def cosine_similarity(counter1: Counter, counter2: Counter) -> float:
    intersection = set(counter1.keys()) & set(counter2.keys())
    numerator = sum([counter1[x] * counter2[x] for x in intersection])
    sum1 = sum([counter1[x]**2 for x in counter1.keys()])
    sum2 = sum([counter2[x]**2 for x in counter2.keys()])
    denominator = math.sqrt(sum1) * math.sqrt(sum2)
    if not denominator:
        return 0.0
    return float(numerator) / denominator

class NLPService:
    @staticmethod
    def analyze_answer(
        user_answer: str,
        question_text: str,
        expected_concepts: list = None,
        reference_answer: str = None
    ) -> dict:
        expected_concepts = expected_concepts or []
        answer_tokens = tokenize(user_answer)
        user_text_lower = user_answer.lower()
        word_count = len(answer_tokens)

        # 1. Concept Detection
        detected_concepts = []
        missing_concepts = []

        for concept in expected_concepts:
            concept_clean = concept.lower()
            # check direct word or substring
            if concept_clean in user_text_lower:
                detected_concepts.append(concept)
            else:
                # check sub-tokens of concept
                sub_tokens = [st for st in concept_clean.split() if st not in STOPWORDS]
                if sub_tokens and all(st in user_text_lower for st in sub_tokens):
                    detected_concepts.append(concept)
                else:
                    missing_concepts.append(concept)

        concept_ratio = (len(detected_concepts) / len(expected_concepts)) if expected_concepts else 0.8

        # 2. Semantic & Relevance Similarity
        ref_text = reference_answer or (question_text + " " + " ".join(expected_concepts))
        c1 = get_term_frequencies(answer_tokens)
        c2 = get_term_frequencies(tokenize(ref_text))
        similarity = cosine_similarity(c1, c2)

        # 3. Technical Score calculation
        # Combine concept coverage (50%), semantic similarity (30%), and length/depth (20%)
        depth_score = min(100.0, max(20.0, (word_count / 80.0) * 100.0))
        relevance_score = round(min(98.0, max(30.0, (similarity * 40.0) + (concept_ratio * 40.0) + 20.0)), 1)
        technical_score = round(min(96.0, max(25.0, (concept_ratio * 55.0) + (depth_score * 0.25) + (similarity * 20.0))), 1)

        # 4. Communication Score
        # Rewards clear sentence structure, moderate length, penalties for very sparse responses
        if word_count < 15:
            communication_score = 45.0
            sentiment = "Hesitant / Brief"
        elif word_count < 40:
            communication_score = 68.0
            sentiment = "Developing"
        elif word_count <= 180:
            communication_score = 86.0
            sentiment = "Clear & Articulate"
        else:
            communication_score = 80.0
            sentiment = "Comprehensive / Detailed"

        # 5. Feedback generation
        strengths = []
        improvements = []

        if detected_concepts:
            strengths.append(f"Successfully incorporated critical concepts: {', '.join(detected_concepts[:3])}.")
        if word_count >= 50:
            strengths.append("Provided detailed context with structured articulation and technical vocabulary.")
        else:
            strengths.append("Addressed the central question prompt directly.")

        if missing_concepts:
            improvements.append(f"Could strengthen response by mentioning {', '.join(missing_concepts[:2])}.")
        if word_count < 40:
            improvements.append("Expand on trade-offs, architecture choices, or concrete production examples.")
        else:
            improvements.append("Consider discussing performance benchmarks or failover handling under peak load.")

        # 6. Dynamic follow-up question generation
        if missing_concepts:
            follow_up = f"Could you elaborate on how you would incorporate {missing_concepts[0]} in this architecture?"
        else:
            follow_up = "How would this solution scale if traffic or dataset volume increased 10x?"

        return {
            "relevance_score": relevance_score,
            "technical_accuracy_score": technical_score,
            "communication_score": communication_score,
            "sentiment": sentiment,
            "detected_concepts": detected_concepts,
            "missing_concepts": missing_concepts,
            "feedback_strengths": strengths,
            "feedback_improvements": improvements,
            "follow_up_prompt": follow_up,
            "word_count": word_count
        }

nlp_service = NLPService()
