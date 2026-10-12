import re
import io
from pypdf import PdfReader

KNOWN_SKILLS_ONTOLOGY = {
    "react": "React",
    "node.js": "Node.js",
    "nodejs": "Node.js",
    "python": "Python",
    "javascript": "JavaScript",
    "typescript": "TypeScript",
    "sql": "SQL",
    "postgresql": "PostgreSQL",
    "mongodb": "MongoDB",
    "docker": "Docker",
    "kubernetes": "Kubernetes",
    "aws": "AWS",
    "git": "Git",
    "rest api": "REST APIs",
    "rest apis": "REST APIs",
    "graphql": "GraphQL",
    "html": "HTML5",
    "html5": "HTML5",
    "css": "CSS3",
    "css3": "CSS3",
    "redux": "Redux",
    "fastapi": "FastAPI",
    "django": "Django",
    "flask": "Flask",
    "express": "Express.js",
    "express.js": "Express.js",
    "ci/cd": "CI/CD",
    "machine learning": "Machine Learning",
    "tensorflow": "TensorFlow",
    "pytorch": "PyTorch",
    "scikit-learn": "Scikit-Learn",
    "pandas": "Pandas",
    "numpy": "NumPy",
    "data structures": "Data Structures & Algorithms",
    "dsa": "Data Structures & Algorithms",
    "microservices": "Microservices",
    "redis": "Redis",
    "kafka": "Apache Kafka",
    "agile": "Agile / Scrum",
    "problem solving": "Problem Solving",
    "team collaboration": "Team Collaboration"
}

class ResumeParser:
    @staticmethod
    def extract_text_from_pdf(file_bytes: bytes) -> str:
        try:
            reader = PdfReader(io.BytesIO(file_bytes))
            text = ""
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
            return text
        except Exception as e:
            raise ValueError(f"Failed to read PDF document: {str(e)}")

    @staticmethod
    def parse_resume_content(raw_text: str) -> dict:
        text_lower = raw_text.lower()

        # 1. Email Extraction
        email_match = re.search(r'[\w\.-]+@[\w\.-]+\.\w+', raw_text)
        email = email_match.group(0) if email_match else None

        # 2. Phone Extraction
        phone_match = re.search(r'(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', raw_text)
        phone = phone_match.group(0) if phone_match else None

        # 3. Name Heuristic (First line or line containing uppercase words)
        lines = [l.strip() for l in raw_text.split('\n') if len(l.strip()) > 2]
        name = lines[0] if lines else "Candidate"
        if email and name == email:
            name = lines[1] if len(lines) > 1 else "Candidate"

        # 4. Degree / Education Extraction
        degree = "B.Tech / B.E. Computer Science"
        if "master" in text_lower or "m.tech" in text_lower or "ms " in text_lower:
            degree = "M.Tech / M.S. Computer Science"
        elif "bca" in text_lower or "mca" in text_lower:
            degree = "BCA / MCA Information Technology"
        elif "bachelor" in text_lower or "b.tech" in text_lower:
            degree = "B.Tech Computer Science & Engineering"

        # 5. Experience Extraction
        experience_years = 0
        exp_matches = re.findall(r'(\d+)\+?\s*(?:years?|yrs?)\s*(?:of)?\s*exp', text_lower)
        if exp_matches:
            experience_years = int(exp_matches[0])
        elif "intern" in text_lower or "fresher" in text_lower or "graduate" in text_lower:
            experience_years = 0
        else:
            experience_years = 1

        # 6. Skill Mining against ontology
        detected_skills = []
        for term, formal_name in KNOWN_SKILLS_ONTOLOGY.items():
            pattern = r'\b' + re.escape(term) + r'\b'
            if re.search(pattern, text_lower):
                if formal_name not in detected_skills:
                    detected_skills.append(formal_name)

        # 7. Project extraction
        projects = []
        project_blocks = re.split(r'(?i)\bprojects?\b', raw_text)
        if len(project_blocks) > 1:
            snippet = project_blocks[1][:400].strip()
            project_lines = [pl.strip() for pl in snippet.split('\n') if len(pl.strip()) > 15]
            projects = project_lines[:3]
        if not projects:
            projects = ["E-Commerce Microservices Platform", "Real-Time Chat Application"]

        return {
            "name": name,
            "email": email,
            "phone": phone,
            "degree": degree,
            "experience_years": experience_years,
            "experience_level": "Fresher / Entry-Level" if experience_years <= 1 else f"{experience_years} Years Experience",
            "skills": detected_skills,
            "projects": projects,
            "raw_text_length": len(raw_text)
        }

resume_parser = ResumeParser()
