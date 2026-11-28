-- ============================================================================
-- Interview IQ — Supabase tables, PART 1: create the tables (uuid version)
-- Run in: Supabase Dashboard -> SQL Editor -> New query -> paste -> Run
-- Then run Part 2, then Part 3, in order.
-- Safe to run more than once: everything uses IF NOT EXISTS.
--
-- Fixed from your screenshot: your tables use uuid ids (Supabase dashboard
-- default), NOT numbers/text. So every id and link column below is uuid.
-- Also: your questions table links to interviews (interview_id), not to
-- job_roles — the SQL below matches YOUR design, not the old backend models.
-- And there is no public users table in your project: user_id is the
-- Supabase Auth user (auth.users). If your backend creates its own users
-- instead, tell me — that is a separate change.
--
-- Tables: interviews, interview_questions, resumes, candidate_profiles
--         ("profile"), interview_responses ("answers"),
--         analysis_results ("resume analyze")
-- ============================================================================

CREATE TABLE IF NOT EXISTS interviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  target_role VARCHAR(100) DEFAULT 'Full Stack Engineer',
  experience_level VARCHAR(50) DEFAULT 'Fresher',
  interview_type VARCHAR(50) DEFAULT 'Technical',
  difficulty VARCHAR(50) DEFAULT 'Medium',
  question_count INTEGER DEFAULT 5,
  mode VARCHAR(50) DEFAULT 'video',
  avatar_persona VARCHAR(100) DEFAULT 'Dr. Sarah Lin',
  status VARCHAR(50) DEFAULT 'in_progress',
  overall_score DOUBLE PRECISION DEFAULT 0.0,
  technical_score DOUBLE PRECISION DEFAULT 0.0,
  communication_score DOUBLE PRECISION DEFAULT 0.0,
  relevance_score DOUBLE PRECISION DEFAULT 0.0,
  created_at TIMESTAMPTZ DEFAULT now(),
  completed_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS interview_questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  interview_id UUID REFERENCES interviews(id) ON DELETE CASCADE,
  category VARCHAR(50) DEFAULT 'Technical',
  difficulty VARCHAR(50) DEFAULT 'Medium',
  question_text TEXT NOT NULL,
  expected_concepts JSONB DEFAULT '[]'::jsonb,
  reference_answer TEXT,
  rubric_criteria JSONB DEFAULT '{}'::jsonb
);

CREATE TABLE IF NOT EXISTS resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  file_path VARCHAR(500),
  raw_text TEXT,
  extracted_name VARCHAR(255),
  extracted_email VARCHAR(255),
  extracted_degree VARCHAR(255),
  extracted_skills JSONB DEFAULT '[]'::jsonb,
  extracted_experience JSONB DEFAULT '[]'::jsonb,
  extracted_projects JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS candidate_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  target_role VARCHAR(100) DEFAULT 'Full Stack Engineer',
  experience_level VARCHAR(50) DEFAULT 'Fresher / Entry-Level',
  degree VARCHAR(100) DEFAULT 'B.Tech Computer Science',
  college VARCHAR(200) DEFAULT 'Institute of Technology',
  grad_year INTEGER DEFAULT 2026,
  readiness_score DOUBLE PRECISION DEFAULT 78.0,
  technical_score DOUBLE PRECISION DEFAULT 76.0,
  communication_score DOUBLE PRECISION DEFAULT 82.0,
  skills JSONB DEFAULT '[]'::jsonb,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS interview_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  interview_id UUID NOT NULL REFERENCES interviews(id) ON DELETE CASCADE,
  question_id UUID REFERENCES interview_questions(id) ON DELETE SET NULL,
  question_text TEXT NOT NULL,
  user_answer TEXT NOT NULL,
  question_order INTEGER DEFAULT 1,
  audio_duration_seconds DOUBLE PRECISION DEFAULT 0.0,
  words_per_minute DOUBLE PRECISION DEFAULT 0.0,
  filler_word_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS analysis_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  response_id UUID NOT NULL REFERENCES interview_responses(id) ON DELETE CASCADE,
  relevance_score DOUBLE PRECISION DEFAULT 0.0,
  technical_accuracy_score DOUBLE PRECISION DEFAULT 0.0,
  communication_score DOUBLE PRECISION DEFAULT 0.0,
  sentiment VARCHAR(50) DEFAULT 'Confident',
  feedback_strengths JSONB DEFAULT '[]'::jsonb,
  feedback_improvements JSONB DEFAULT '[]'::jsonb,
  detected_concepts JSONB DEFAULT '[]'::jsonb,
  missing_concepts JSONB DEFAULT '[]'::jsonb,
  follow_up_prompt TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
-- ============================================================================
-- Interview IQ — Supabase tables, PART 2: complete columns + links (uuid)
-- Run AFTER Part 1. Safe to run more than once.
-- Adds any missing column to tables that already exist, and adds the
-- foreign keys (links) if they are not there yet.
-- ============================================================================

-- interviews
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS user_id UUID;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS target_role VARCHAR(100) DEFAULT 'Full Stack Engineer';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS experience_level VARCHAR(50) DEFAULT 'Fresher';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS interview_type VARCHAR(50) DEFAULT 'Technical';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS difficulty VARCHAR(50) DEFAULT 'Medium';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS question_count INTEGER DEFAULT 5;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS mode VARCHAR(50) DEFAULT 'video';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS avatar_persona VARCHAR(100) DEFAULT 'Dr. Sarah Lin';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS status VARCHAR(50) DEFAULT 'in_progress';
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS overall_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS technical_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS communication_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS relevance_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();
ALTER TABLE interviews ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;

-- interview_questions
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS interview_id UUID;
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS category VARCHAR(50) DEFAULT 'Technical';
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS difficulty VARCHAR(50) DEFAULT 'Medium';
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS question_text TEXT;
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS expected_concepts JSONB DEFAULT '[]'::jsonb;
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS reference_answer TEXT;
ALTER TABLE interview_questions ADD COLUMN IF NOT EXISTS rubric_criteria JSONB DEFAULT '{}'::jsonb;

-- resumes
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS user_id UUID;
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS filename VARCHAR(255);
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS file_path VARCHAR(500);
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS raw_text TEXT;
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_name VARCHAR(255);
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_email VARCHAR(255);
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_degree VARCHAR(255);
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_skills JSONB DEFAULT '[]'::jsonb;
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_experience JSONB DEFAULT '[]'::jsonb;
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS extracted_projects JSONB DEFAULT '[]'::jsonb;
ALTER TABLE resumes ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

-- candidate_profiles
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS user_id UUID;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS full_name VARCHAR(255);
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS target_role VARCHAR(100) DEFAULT 'Full Stack Engineer';
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS experience_level VARCHAR(50) DEFAULT 'Fresher / Entry-Level';
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS degree VARCHAR(100) DEFAULT 'B.Tech Computer Science';
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS college VARCHAR(200) DEFAULT 'Institute of Technology';
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS grad_year INTEGER DEFAULT 2026;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS readiness_score DOUBLE PRECISION DEFAULT 78.0;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS technical_score DOUBLE PRECISION DEFAULT 76.0;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS communication_score DOUBLE PRECISION DEFAULT 82.0;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS skills JSONB DEFAULT '[]'::jsonb;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS bio TEXT;
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();
ALTER TABLE candidate_profiles ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT now();

-- interview_responses
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS interview_id UUID;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS question_id UUID;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS question_text TEXT;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS user_answer TEXT;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS question_order INTEGER DEFAULT 1;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS audio_duration_seconds DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS words_per_minute DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS filler_word_count INTEGER DEFAULT 0;
ALTER TABLE interview_responses ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

-- analysis_results
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS response_id UUID;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS relevance_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS technical_accuracy_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS communication_score DOUBLE PRECISION DEFAULT 0.0;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS sentiment VARCHAR(50) DEFAULT 'Confident';
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS feedback_strengths JSONB DEFAULT '[]'::jsonb;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS feedback_improvements JSONB DEFAULT '[]'::jsonb;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS detected_concepts JSONB DEFAULT '[]'::jsonb;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS missing_concepts JSONB DEFAULT '[]'::jsonb;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS follow_up_prompt TEXT;
ALTER TABLE analysis_results ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT now();

-- --------------------------------------------------------------------------
-- Links (foreign keys) on tables that already existed. Skipped if present.
-- --------------------------------------------------------------------------

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_interviews_user') THEN
    ALTER TABLE interviews ADD CONSTRAINT fk_interviews_user FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_questions_interview') THEN
    ALTER TABLE interview_questions ADD CONSTRAINT fk_questions_interview FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_resumes_user') THEN
    ALTER TABLE resumes ADD CONSTRAINT fk_resumes_user FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_profiles_user') THEN
    ALTER TABLE candidate_profiles ADD CONSTRAINT fk_profiles_user FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_responses_interview') THEN
    ALTER TABLE interview_responses ADD CONSTRAINT fk_responses_interview FOREIGN KEY (interview_id) REFERENCES interviews(id) ON DELETE CASCADE;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_responses_question') THEN
    ALTER TABLE interview_responses ADD CONSTRAINT fk_responses_question FOREIGN KEY (question_id) REFERENCES interview_questions(id) ON DELETE SET NULL;
  END IF;
END $$;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_analysis_response') THEN
    ALTER TABLE analysis_results ADD CONSTRAINT fk_analysis_response FOREIGN KEY (response_id) REFERENCES interview_responses(id) ON DELETE CASCADE;
  END IF;
END $$;
-- ============================================================================
-- Interview IQ — Supabase tables, PART 3: indexes + security (RLS)
-- Run AFTER Part 2. Safe to run more than once.
-- Turns on Row Level Security for every table, with a starter policy that
-- lets signed-in users use the app. The backend (secret key) bypasses RLS.
-- Tighten these policies before production — e.g. users only see their own rows.
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_questions_interview ON interview_questions(interview_id);
CREATE INDEX IF NOT EXISTS idx_interviews_user ON interviews(user_id);
CREATE INDEX IF NOT EXISTS idx_resumes_user ON resumes(user_id);
CREATE INDEX IF NOT EXISTS idx_profiles_user ON candidate_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_responses_interview ON interview_responses(interview_id);
CREATE INDEX IF NOT EXISTS idx_responses_question ON interview_responses(question_id);
CREATE INDEX IF NOT EXISTS idx_analysis_response ON analysis_results(response_id);

ALTER TABLE interviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE interview_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE candidate_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE interview_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE analysis_results ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS allow_all_authenticated ON interviews;
CREATE POLICY allow_all_authenticated ON interviews FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS allow_all_authenticated ON interview_questions;
CREATE POLICY allow_all_authenticated ON interview_questions FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS allow_all_authenticated ON resumes;
CREATE POLICY allow_all_authenticated ON resumes FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS allow_all_authenticated ON candidate_profiles;
CREATE POLICY allow_all_authenticated ON candidate_profiles FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS allow_all_authenticated ON interview_responses;
CREATE POLICY allow_all_authenticated ON interview_responses FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS allow_all_authenticated ON analysis_results;
CREATE POLICY allow_all_authenticated ON analysis_results FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- To check it worked, run this in the SQL Editor:
-- SELECT table_name, column_name, data_type
-- FROM information_schema.columns
-- WHERE table_schema = 'public'
-- ORDER BY table_name, ordinal_position;
