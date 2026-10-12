ROLE_BENCHMARKS = {
    "Full Stack Engineer": {
        "required_skills": ["React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git", "Docker", "Data Structures & Algorithms"],
        "benchmark_readiness": 85.0
    },
    "Frontend Engineer": {
        "required_skills": ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux", "REST APIs", "Git"],
        "benchmark_readiness": 84.0
    },
    "Backend Engineer": {
        "required_skills": ["Node.js", "Python", "SQL", "PostgreSQL", "REST APIs", "Docker", "Redis", "Data Structures & Algorithms"],
        "benchmark_readiness": 86.0
    },
    "AI / ML Engineer": {
        "required_skills": ["Python", "Machine Learning", "PyTorch", "TensorFlow", "Pandas", "NumPy", "SQL", "Data Structures & Algorithms"],
        "benchmark_readiness": 88.0
    },
    "Data Analyst": {
        "required_skills": ["SQL", "Python", "Pandas", "NumPy", "Data Visualization", "Excel", "Statistics", "Problem Solving"],
        "benchmark_readiness": 80.0
    }
}

LEARNING_ROADMAPS = {
    "Docker": {"title": "Containerization Fundamentals & Dockerfile Optimization", "duration": "2 Weeks", "priority": "High"},
    "Kubernetes": {"title": "Container Orchestration & Cluster Management", "duration": "3 Weeks", "priority": "Medium"},
    "Redis": {"title": "In-Memory Caching & Distributed Session Storage", "duration": "1 Week", "priority": "High"},
    "PostgreSQL": {"title": "Advanced SQL Queries & Indexing Strategies", "duration": "2 Weeks", "priority": "High"},
    "TypeScript": {"title": "Type Safety & Enterprise TypeScript Patterns", "duration": "2 Weeks", "priority": "High"},
    "Machine Learning": {"title": "Supervised & Unsupervised Learning Architectures", "duration": "4 Weeks", "priority": "High"},
    "PyTorch": {"title": "Deep Learning Tensor Computation & Neural Networks", "duration": "3 Weeks", "priority": "High"},
    "Data Structures & Algorithms": {"title": "Graph Algorithms, Dynamic Programming & Big-O", "duration": "4 Weeks", "priority": "Critical"}
}

class SkillGapService:
    @staticmethod
    def calculate_gap(candidate_skills: list, target_role: str) -> dict:
        benchmark = ROLE_BENCHMARKS.get(target_role, ROLE_BENCHMARKS["Full Stack Engineer"])
        required_list = benchmark["required_skills"]
        benchmark_target = benchmark["benchmark_readiness"]

        candidate_set = {s.lower().strip() for s in candidate_skills}

        matching = []
        missing = []

        for req in required_list:
            req_lower = req.lower().strip()
            # fuzzy check or direct inclusion
            matched = any(req_lower in cs or cs in req_lower for cs in candidate_set)
            if matched:
                matching.append({
                    "skill": req,
                    "status": "Proficient",
                    "proficiency": 85.0
                })
            else:
                missing.append({
                    "skill": req,
                    "status": "Missing",
                    "gap_level": "Critical" if req in ["Data Structures & Algorithms", "SQL", "React", "Python"] else "Moderate"
                })

        total_req = len(required_list)
        match_count = len(matching)
        competency_pct = round((match_count / max(1, total_req)) * 100.0, 1)
        gap_percentage = round(max(0.0, benchmark_target - competency_pct), 1)

        # Assemble prioritized roadmaps
        priority_roadmaps = []
        for m in missing:
            skill_name = m["skill"]
            roadmap_info = LEARNING_ROADMAPS.get(skill_name, {
                "title": f"Mastery of {skill_name} in Production",
                "duration": "2 Weeks",
                "priority": "Medium"
            })
            priority_roadmaps.append({
                "skill": skill_name,
                "title": roadmap_info["title"],
                "duration": roadmap_info["duration"],
                "priority": roadmap_info["priority"],
                "gap_level": m["gap_level"]
            })

        return {
            "target_role": target_role,
            "benchmark_target": benchmark_target,
            "candidate_competency_percentage": competency_pct,
            "gap_percentage": gap_percentage,
            "matching_skills": matching,
            "missing_skills": missing,
            "matching_count": match_count,
            "total_required": total_req,
            "priority_learning_areas": priority_roadmaps,
            "calculation_basis": (
                f"Evaluated {match_count} of {total_req} required industry skills against the "
                f"{target_role} baseline benchmark of {benchmark_target}%."
            )
        }

skill_gap_service = SkillGapService()
