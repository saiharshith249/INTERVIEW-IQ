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
        candidate_skills: list, 
        interview_score: float = 78.0,
        experience_level: str = "Fresher"
    ) -> list:
        candidate_set = {s.lower().strip() for s in candidate_skills}
        recommendations = []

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

            skill_match_ratio = len(matching) / len(reqs)
            
            # Weighted suitability: 65% skill coverage + 35% interview technical performance
            perf_factor = min(1.0, max(0.4, interview_score / 100.0))
            suitability_score = round(min(96.0, max(40.0, (skill_match_ratio * 65.0) + (perf_factor * 35.0))), 1)

            reasoning = (
                f"Candidate possesses {len(matching)} of {len(reqs)} core competencies for {role['title']}. "
                f"Demonstrated technical interview proficiency of {interview_score}%."
            )

            recommendations.append({
                "title": role["title"],
                "description": role["description"],
                "suitability_score": suitability_score,
                "avg_salary": role["avg_salary"],
                "industry_demand": role["industry_demand"],
                "matching_skills": matching,
                "missing_skills": missing,
                "reasoning": reasoning
            })

        # Rank by suitability score descending
        recommendations.sort(key=lambda x: x["suitability_score"], reverse=True)
        return recommendations

recommendation_service = RecommendationService()
