from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from .session import engine, Base
from ..models import (
    User, CandidateProfile, JobRole, JobRoleRequirement, 
    InterviewQuestion, Interview, InterviewResponse, AnalysisResult, InterviewReport, AuditLog
)
from ..services.auth_service import get_password_hash

INITIAL_ROLES = [
    {
        "title": "Full Stack Engineer",
        "slug": "fullstack",
        "description": "Architects frontends and microservices backends.",
        "avg_salary": "$92k - $125k",
        "industry_demand": "High Demand",
        "benchmark_readiness": 85.0,
        "skills": ["React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git", "Docker", "Data Structures & Algorithms"]
    },
    {
        "title": "Frontend Engineer",
        "slug": "frontend",
        "description": "Specializes in design systems, state management, and performance.",
        "avg_salary": "$88k - $118k",
        "industry_demand": "High Demand",
        "benchmark_readiness": 84.0,
        "skills": ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Redux", "REST APIs", "Git"]
    },
    {
        "title": "Backend Engineer",
        "slug": "backend",
        "description": "Designs high-throughput APIs, caching, and scalable persistence.",
        "avg_salary": "$95k - $130k",
        "industry_demand": "Very High",
        "benchmark_readiness": 86.0,
        "skills": ["Node.js", "Python", "SQL", "PostgreSQL", "REST APIs", "Docker", "Redis", "Data Structures & Algorithms"]
    },
    {
        "title": "AI / ML Engineer",
        "slug": "aiml",
        "description": "Develops neural pipelines, embeddings, and intelligent agents.",
        "avg_salary": "$105k - $145k",
        "industry_demand": "Explosive Growth",
        "benchmark_readiness": 88.0,
        "skills": ["Python", "Machine Learning", "PyTorch", "TensorFlow", "Pandas", "NumPy", "SQL", "Data Structures & Algorithms"]
    },
    {
        "title": "Data Analyst",
        "slug": "data",
        "description": "Extracts statistical intelligence, ETL pipelines, and executive dashboards.",
        "avg_salary": "$75k - $98k",
        "industry_demand": "Moderate",
        "benchmark_readiness": 80.0,
        "skills": ["SQL", "Python", "Pandas", "NumPy", "Data Visualization", "Excel", "Statistics", "Problem Solving"]
    }
]

SAMPLE_QUESTIONS = [
    # Full Stack
    {
        "role_slug": "fullstack",
        "category": "Architecture & Rendering",
        "difficulty": "Medium",
        "question_text": "Explain how the Virtual DOM in React works and how its reconciliation algorithm minimizes expensive direct DOM mutations.",
        "expected_concepts": ["Virtual DOM", "Reconciliation", "Diffing Algorithm", "Fiber Tree", "Batching", "DOM Reflow"],
        "reference_answer": "React maintains an in-memory lightweight representation of the real DOM. When state changes, a new tree is created and compared with the previous snapshot using an O(n) heuristic diffing algorithm, batching real DOM writes."
    },
    {
        "role_slug": "fullstack",
        "category": "State Management",
        "difficulty": "Medium",
        "question_text": "What is the difference between client-side state management (like Redux or Zustand) and server cache state (like React Query)?",
        "expected_concepts": ["Client State", "Server Cache", "Stale While Revalidate", "Hydration", "Deduplication", "Optimistic Updates"],
        "reference_answer": "Client state manages synchronous UI ephemeral data, whereas server cache state synchronizes asynchronous remote data with caching, background revalidation, and garbage collection."
    },
    {
        "role_slug": "fullstack",
        "category": "Backend Performance",
        "difficulty": "Hard",
        "question_text": "How do you design a database indexing strategy to optimize slow SQL queries with multiple WHERE and ORDER BY clauses?",
        "expected_concepts": ["B-Tree", "Composite Index", "Cardinality", "Index Scan", "EXPLAIN ANALYZE", "Covering Index"],
        "reference_answer": "Use composite B-Tree indexes matching equality columns first followed by range/order columns according to the left-prefix rule, verified via EXPLAIN ANALYZE."
    },
    {
        "role_slug": "fullstack",
        "category": "Security",
        "difficulty": "Medium",
        "question_text": "How do you protect a modern REST API from Cross-Site Scripting (XSS), SQL Injection, and Cross-Site Request Forgery (CSRF)?",
        "expected_concepts": ["Parameterized Queries", "Sanitization", "HttpOnly Cookies", "SameSite Flag", "CSP Headers", "CORS"],
        "reference_answer": "Prevent SQL injection with prepared parameterized statements; stop XSS by sanitizing inputs and using Content Security Policy headers; prevent CSRF using SameSite HttpOnly cookies or anti-CSRF tokens."
    },
    {
        "role_slug": "fullstack",
        "category": "System Design",
        "difficulty": "Hard",
        "question_text": "Walk me through how you would architect a horizontally scalable URL shortening service capable of handling 10,000 requests per second.",
        "expected_concepts": ["Base62 Encoding", "Distributed ID Generator", "Snowflake", "Redis Cache", "Database Sharding", "Read Replicas"],
        "reference_answer": "Generate distributed IDs using Snowflake or range partitions, convert to Base62 strings, cache hot URLs in distributed Redis with LRU eviction, and store long URLs in sharded databases with read replicas."
    },
    # Frontend
    {
        "role_slug": "frontend",
        "category": "Core JavaScript",
        "difficulty": "Medium",
        "question_text": "Explain the JavaScript Event Loop, microtasks (Promises), and macrotasks (setTimeout, I/O).",
        "expected_concepts": ["Call Stack", "Event Loop", "Microtask Queue", "Macrotask Queue", "Job Queue", "Non-blocking I/O"],
        "reference_answer": "Synchronous code runs on the single-threaded call stack. Microtasks are drained completely after each stack frame before the next macrotask is dequeued from the event queue."
    },
    {
        "role_slug": "frontend",
        "category": "Performance",
        "difficulty": "Medium",
        "question_text": "How do you diagnose and optimize Core Web Vitals such as Largest Contentful Paint (LCP) and Interaction to Next Paint (INP)?",
        "expected_concepts": ["Largest Contentful Paint", "INP", "Render Blocking Resources", "Fetch Priority", "Code Splitting", "Web Workers"],
        "reference_answer": "Preload hero assets with fetchpriority high, eliminate render-blocking CSS/JS through code splitting, and defer long main-thread tasks to Web Workers to minimize input delay."
    },
    # Backend
    {
        "role_slug": "backend",
        "category": "Concurrency & Architecture",
        "difficulty": "Hard",
        "question_text": "Compare horizontal scaling using stateless containerized services with vertical scaling, and describe how distributed sessions are handled.",
        "expected_concepts": ["Stateless Architecture", "Horizontal Pod Autoscaling", "Redis Session Store", "Load Balancer", "Sticky Sessions", "Sticky Routing"],
        "reference_answer": "Horizontal scaling adds identical stateless compute nodes behind a load balancer, offloading session state to a distributed cache like Redis to avoid node affinity."
    },
    {
        "role_slug": "backend",
        "category": "API Protocols",
        "difficulty": "Medium",
        "question_text": "When would you choose gRPC over REST with JSON, and how does HTTP/2 multiplexing benefit inter-service communication?",
        "expected_concepts": ["Protocol Buffers", "HTTP/2 Multiplexing", "Binary Serialization", "Streaming", "Low Latency", "Head of Line Blocking"],
        "reference_answer": "gRPC leverages Protobuf binary encoding and HTTP/2 single-connection multiplexing for microservices inter-communication where low serialization latency and streaming are paramount."
    },
    # AI / ML
    {
        "role_slug": "aiml",
        "category": "Deep Learning",
        "difficulty": "Hard",
        "question_text": "Explain the Transformer Self-Attention mechanism and how Scaled Dot-Product Attention captures long-range dependencies.",
        "expected_concepts": ["Query Key Value", "Scaled Dot-Product", "Softmax", "Multi-Head Attention", "Positional Encoding", "O(N^2) Complexity"],
        "reference_answer": "Query and Key matrices are multiplied, scaled by sqrt(d_k), passed through softmax to generate dynamic attention weights over all positions, and multiplied by Value vectors."
    }
]

def init_db(db: Session):
    # 1. Create tables
    Base.metadata.create_all(bind=engine)

    # 2. Seed Job Roles if missing
    existing_roles = db.query(JobRole).count()
    if existing_roles == 0:
        for r_data in INITIAL_ROLES:
            role = JobRole(
                title=r_data["title"],
                slug=r_data["slug"],
                description=r_data["description"],
                avg_salary=r_data["avg_salary"],
                industry_demand=r_data["industry_demand"],
                benchmark_readiness=r_data["benchmark_readiness"],
                required_skills=r_data["skills"]
            )
            db.add(role)
            db.flush()

            for sk in r_data["skills"]:
                req = JobRoleRequirement(
                    job_role_id=role.id,
                    skill_name=sk,
                    importance="Required" if sk in ["SQL", "React", "Python", "Node.js"] else "Preferred",
                    min_proficiency=80.0
                )
                db.add(req)
        db.commit()

    # 3. Seed Interview Questions
    existing_questions = db.query(InterviewQuestion).count()
    if existing_questions == 0:
        roles_by_slug = {r.slug: r for r in db.query(JobRole).all()}
        for q in SAMPLE_QUESTIONS:
            role_obj = roles_by_slug.get(q["role_slug"])
            question = InterviewQuestion(
                job_role_id=role_obj.id if role_obj else None,
                category=q["category"],
                difficulty=q["difficulty"],
                question_text=q["question_text"],
                expected_concepts=q["expected_concepts"],
                reference_answer=q["reference_answer"],
                rubric_criteria={
                    "relevance_weight": 0.35,
                    "technical_weight": 0.45,
                    "communication_weight": 0.20
                }
            )
            db.add(question)
        db.commit()

    # 4. Seed Demo Users if missing
    demo_candidate = db.query(User).filter(User.email == "candidate@interviewiq.com").first()
    if not demo_candidate:
        demo_candidate = User(
            email="candidate@interviewiq.com",
            hashed_password=get_password_hash("Demo123!"),
            role="candidate"
        )
        db.add(demo_candidate)
        db.flush()

        profile = CandidateProfile(
            user_id=demo_candidate.id,
            full_name="Rahul Sharma",
            target_role="Full Stack Engineer",
            experience_level="Fresher / Entry-Level",
            degree="B.Tech Computer Science & Engineering",
            college="Delhi Technological University",
            grad_year=2026,
            readiness_score=78.0,
            technical_score=76.0,
            communication_score=82.0,
            skills=["React", "Node.js", "JavaScript", "SQL", "REST APIs", "Git", "Problem Solving", "HTML5", "CSS3"],
            bio="Pre-final year CS student passionate about building scalable web applications and distributed systems."
        )
        db.add(profile)
        db.commit()

    demo_admin = db.query(User).filter(User.email == "admin@interviewiq.com").first()
    if not demo_admin:
        demo_admin = User(
            email="admin@interviewiq.com",
            hashed_password=get_password_hash("Admin123!"),
            role="admin"
        )
        db.add(demo_admin)
        db.commit()

    # 5. Seed Initial Audit Log
    if db.query(AuditLog).count() == 0:
        log1 = AuditLog(
            actor_email="admin@interviewiq.com",
            action="SYSTEM_INIT",
            details="Interview IQ production database tables initialized with standard academic benchmarks and question banks."
        )
        db.add(log1)
        db.commit()
