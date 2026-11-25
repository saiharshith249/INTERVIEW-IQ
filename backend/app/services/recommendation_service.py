from typing import List, Dict, Any
from .skill_gap_service import ROLE_BENCHMARKS

CAREER_ROLES_METADATA = [
    {
        "title": "Full Stack Engineer",
        "description": "Architects modern responsive frontends and resilient microservices backends.",
        "avg_salary": "$92k - $125k",
        "industry_demand": "High Demand (38k+ openings)",
        "primary_skills": ["React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git", "Docker", "Data Structures & Algorithms"]
    },
    {
        "title": "Frontend Engineer",
        "description": "Specializes in design systems, state management, and Core Web Vitals optimization.",
        "avg_salary": "$88k - $118k",
        "industry_demand": "High Demand (26k+ openings)",
        "primary_skills": ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux", "REST APIs", "Git"]
    },
    {
        "title": "Backend Engineer",
        "description": "Focuses on high-throughput REST/gRPC APIs, database caching, and distributed systems.",
        "avg_salary": "$95k - $130k",
        "industry_demand": "Very High (32k+ openings)",
        "primary_skills": ["Node.js", "Python", "SQL", "PostgreSQL", "REST APIs", "Docker", "Redis", "Data Structures & Algorithms"]
    },
    {
        "title": "AI / ML Engineer",
        "description": "Develops transformer pipelines, model fine-tuning, vector search, and MLOps.",
        "avg_salary": "$105k - $145k",
        "industry_demand": "Explosive Growth (45k+ openings)",
        "primary_skills": ["Python", "Machine Learning", "PyTorch", "TensorFlow", "Pandas", "NumPy", "SQL", "Data Structures & Algorithms"]
    },
    {
        "title": "Data Analyst",
        "description": "Extracts actionable commercial insights, builds SQL pipelines, and designs executive dashboards.",
        "avg_salary": "$75k - $98k",
        "industry_demand": "Moderate (19k+ openings)",
        "primary_skills": ["SQL", "Python", "Pandas", "NumPy", "Data Visualization", "Excel", "Statistics", "Problem Solving"]
    }
]

class RecommendationService:
    @staticmethod
    def get_recommendations(
        candidate_skills: List[str] = None, 
        interview_score: float = 78.0,
        experience_level: str = "Fresher"
    ) -> List[Dict[str, Any]]:
        """
        Calibrated Career Recommendation Engine:
        Suitability = (Skill Match Ratio * 0.65) + (Interview Performance Factor * 0.35)
        Handles empty or sparse profiles gracefully and returns transparent point attributions.
        """
        candidate_skills = candidate_skills or []
        candidate_set = {s.lower().strip() for s in candidate_skills if s and s.strip()}
        recommendations = []

        # Safe bounding of interview performance factor
        if interview_score is None or interview_score <= 0:
            effective_score = 65.0
        else:
            effective_score = min(100.0, max(20.0, float(interview_score)))

        perf_factor = effective_score / 100.0

        for role in CAREER_ROLES_METADATA:
            reqs = role["primary_skills"]
            matching = []
            missing = []

            for r in reqs:
                r_lower = r.lower().strip()
                if any(r_lower in cs or cs in r_lower for cs in candidate_set):
                    matching.append(r)
                else:
                    missing.append(r)

            total_reqs = len(reqs)
            skill_match_ratio = (len(matching) / total_reqs) if total_reqs > 0 else 0.0

            # 65% Skill Vector Overlap + 35% Interview Performance
            skill_points = round(skill_match_ratio * 65.0, 1)
            perf_points = round(perf_factor * 35.0, 1)
            raw_suitability = skill_points + perf_points

            # Bounded between 25% and 98%
            suitability_score = round(min(98.0, max(25.0, raw_suitability)), 1)

            reasoning = (
                f"Candidate exhibits {len(matching)} of {total_reqs} primary skills ({round(skill_match_ratio * 100)}% coverage) "
                f"with evaluated technical interview score of {effective_score}%."
            )

            formula_breakdown = {
                "skill_match_ratio": round(skill_match_ratio, 3),
                "skill_component_points": skill_points,
                "skill_component_max": 65.0,
                "interview_performance_factor": round(perf_factor, 3),
                "interview_component_points": perf_points,
                "interview_component_max": 35.0,
                "total_suitability_score": suitability_score
            }

            recommendations.append({
                "title": role["title"],
                "description": role["description"],
                "suitability_score": suitability_score,
                "avg_salary": role["avg_salary"],
                "industry_demand": role["industry_demand"],
                "matching_skills": matching,
                "missing_skills": missing,
                "reasoning": reasoning,
                "formula_breakdown": formula_breakdown
            })

        # Rank by suitability score descending
        recommendations.sort(key=lambda x: x["suitability_score"], reverse=True)
        return recommendations

recommendation_service = RecommendationService()
