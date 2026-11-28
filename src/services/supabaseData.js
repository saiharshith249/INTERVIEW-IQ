// Supabase data layer for Interview IQ (frontend only, publishable key).
// Every function is safe to call when Supabase is unconfigured or offline:
// it returns null / [] instead of throwing, so demo / Local Prototype Mode
// never breaks.
//
// Tables used (all uuid, verified live in Supabase project
// oscazxhjjxtejdzqrknz):
//   profiles(id, full_name, email, role, domain, created_at)
//   interviews(id, user_id, domain, difficulty, total_questions,
//     duration_minutes, status, overall_score INTEGER, started_at,
//     completed_at, created_at, target_role, experience_level,
//     interview_type, question_count, mode, avatar_persona,
//     technical_score, communication_score, relevance_score)
//   interview_questions(id, interview_id, question_number, question_text,
//     question_type, created_at, category, difficulty, expected_concepts,
//     reference_answer, rubric_criteria)
//   interview_answers(id, question_id, user_id, transcript,
//     answer_score INTEGER, feedback, eye_contact_percentage int, answered_at)
//   interview_reports(id, interview_id, user_id, overall_score INTEGER,
//     technical_score INTEGER, communication_score INTEGER,
//     eye_contact_score INTEGER, strengths, weaknesses,
//     improvement_suggestions, final_feedback, created_at)
//
// INTEGER score columns must receive rounded integers — never floats.

import { supabase, isSupabaseConfigured } from './supabase';

// --- Auth error messages ---------------------------------------------------

export function friendlyAuthError(error) {
  const message = (error && error.message) || '';
  if (/invalid login credentials/i.test(message)) {
    return 'Incorrect email or password. If you do not have an account yet, create one first.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'Please confirm your email first — check your inbox for the confirmation link, then sign in.';
  }
  if (/user already registered|already exists/i.test(message)) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (/network|fetch failed|failed to fetch/i.test(message)) {
    return 'Could not reach Supabase. Check your connection and try again.';
  }
  if (/password/i.test(message) && /at least|6 characters/i.test(message)) {
    return 'Password must be at least 6 characters.';
  }
  return message || 'Something went wrong. Please try again.';
}

// --- Profiles ---------------------------------------------------------------

// Returns the profiles row for an auth user, creating it on first sign-in.
// Never throws — returns null when Supabase is unavailable.
export async function fetchOrCreateProfile(authUser) {
  if (!isSupabaseConfigured() || !authUser) return null;
  try {
    const { data: existing } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authUser.id)
      .maybeSingle();
    if (existing) return existing;

    const fullName =
      authUser.user_metadata?.full_name ||
      authUser.email?.split('@')[0] ||
      'Candidate';
    const { data: created } = await supabase
      .from('profiles')
      .upsert(
        { id: authUser.id, full_name: fullName, email: authUser.email, role: 'candidate' },
        { onConflict: 'id' }
      )
      .select()
      .single();
    return created || null;
  } catch (err) {
    console.warn('[Supabase] profile lookup failed:', err?.message || err);
    return null;
  }
}

// --- Interview persistence ---------------------------------------------------

const roundInt = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : 0;
};

// Saves a finished interview + its answers + its report to Supabase.
// Only call with a real signed-in user. Returns { interviewId } or null.
// Never throws — failures are logged and swallowed so the report flow
// the user already sees is never interrupted.
export async function saveInterviewToSupabase({ userId, interview, report }) {
  if (!isSupabaseConfigured() || !userId || !interview || !report) return null;
  try {
    const questionCount = interview.questions?.length || report.questions?.length || 0;

    const { data: interviewRow, error: interviewError } = await supabase
      .from('interviews')
      .insert({
        user_id: userId,
        domain: interview.config?.roleTitle || report.role || null,
        target_role: interview.config?.roleTitle || report.role || null,
        experience_level: interview.config?.experience || 'Fresher',
        interview_type: interview.config?.interviewType || 'Technical',
        difficulty: interview.config?.difficulty || 'Medium',
        question_count: questionCount,
        total_questions: questionCount,
        mode: (interview.config?.mode || 'video').toLowerCase(),
        avatar_persona:
          interview.config?.interviewerGender === 'male' ? 'David Chen' : 'Dr. Sarah Lin',
        status: 'completed',
        overall_score: roundInt(report.score),
        technical_score: report.technicalScore ?? 0,
        communication_score: report.communicationScore ?? 0,
        relevance_score: report.relevanceScore ?? 0,
        duration_minutes: Math.max(
          1,
          Math.round((Date.now() - (interview.startTime || Date.now())) / 60000)
        ),
        started_at: interview.startTime
          ? new Date(interview.startTime).toISOString()
          : new Date().toISOString(),
        completed_at: new Date().toISOString(),
      })
      .select('id')
      .single();
    if (interviewError || !interviewRow) {
      console.warn('[Supabase] interview insert failed:', interviewError?.message);
      return null;
    }
    const interviewId = interviewRow.id;

    const answers = (interview.answers || []).filter((a) => a && a.userAnswer);
    if (answers.length > 0) {
      const answerRows = answers.map((ans) => {
        const analysis = ans.analysis || {};
        const hasScores =
          analysis.technical != null ||
          analysis.communication != null ||
          analysis.relevance != null;
        return {
          // Local question banks have no Supabase interview_questions ids,
          // so question_id stays null; the transcript carries the answer.
          question_id: null,
          user_id: userId,
          transcript: ans.userAnswer,
          answer_score: hasScores
            ? roundInt(
                ((analysis.technical || 0) +
                  (analysis.communication || 0) +
                  (analysis.relevance || 0)) /
                  3
              )
            : null,
          feedback: analysis.feedback || analysis.verdict || null,
          eye_contact_percentage:
            analysis.eyeContact ?? ans.telemetry?.eyeContactPercentage ?? null,
          answered_at: new Date().toISOString(),
        };
      });
      const { error: answersError } = await supabase
        .from('interview_answers')
        .insert(answerRows);
      if (answersError) {
        console.warn('[Supabase] answers insert failed:', answersError.message);
      }
    }

    const { error: reportError } = await supabase.from('interview_reports').insert({
      interview_id: interviewId,
      user_id: userId,
      overall_score: roundInt(report.score),
      technical_score: roundInt(report.technicalScore),
      communication_score: roundInt(report.communicationScore),
      eye_contact_score: null, // the app does not measure eye contact
      strengths: report.strengths || [],
      weaknesses: [], // the app computes improvements, not a separate weaknesses list
      improvement_suggestions: report.improvements || [],
      final_feedback: `Completed ${report.role || 'mock'} interview with an overall score of ${roundInt(report.score)}%.`,
    });
    if (reportError) {
      console.warn('[Supabase] report insert failed:', reportError.message);
    }

    return { interviewId };
  } catch (err) {
    console.warn('[Supabase] save interview failed:', err?.message || err);
    return null;
  }
}

// --- History -----------------------------------------------------------------

const ROLE_SLUGS = {
  'full stack developer': 'fullstack',
  'frontend developer': 'frontend',
  'backend developer': 'backend',
  'ai/ml engineer': 'aiml',
  'ai / ml engineer': 'aiml',
  'data analyst': 'data',
};

function roleSlugFromTitle(title) {
  if (!title) return 'fullstack';
  const key = String(title).trim().toLowerCase();
  if (ROLE_SLUGS[key]) return ROLE_SLUGS[key];
  if (key.includes('frontend')) return 'frontend';
  if (key.includes('backend')) return 'backend';
  if (key.includes('ai') || key.includes('machine learning')) return 'aiml';
  if (key.includes('data')) return 'data';
  return 'fullstack';
}

function formatReportDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}

// Maps a Supabase interviews row (+ its interview_reports row, if any) to the
// report shape the History and Report pages already render.
export function mapInterviewRowToHistoryItem(row, reportRow) {
  return {
    id: row.id,
    role: row.target_role || row.domain || 'Full Stack Developer',
    roleId: roleSlugFromTitle(row.target_role || row.domain),
    type: `${row.interview_type || 'Technical'} Interview (${row.difficulty || 'Medium'})`,
    date: formatReportDate(row.created_at),
    duration: `${row.duration_minutes || 0} mins`,
    score: row.overall_score ?? 0,
    technicalScore: Math.round(row.technical_score ?? 0),
    communicationScore: Math.round(row.communication_score ?? 0),
    relevanceScore: Math.round(row.relevance_score ?? 0),
    fluencyScore: null, // fluency is not stored in Supabase — shown as "—"
    status: 'Completed',
    strengths: reportRow?.strengths || [],
    improvements: reportRow?.improvement_suggestions || [],
    // Per-question text is not stored in interview_answers, so a Supabase
    // history item has no question breakdown to show.
    questions: [],
    _source: 'supabase',
  };
}

// Returns the user's interviews newest-first, or null when Supabase is
// unconfigured/unreachable (caller falls back to on-device history).
// Returns [] when the user genuinely has no saved interviews.
export async function fetchSupabaseHistory(userId) {
  if (!isSupabaseConfigured() || !userId) return null;
  try {
    const { data: interviews, error } = await supabase
      .from('interviews')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) {
      console.warn('[Supabase] history fetch failed:', error.message);
      return null;
    }
    if (!interviews || interviews.length === 0) return [];
    const ids = interviews.map((row) => row.id);
    const { data: reports } = await supabase
      .from('interview_reports')
      .select('*')
      .in('interview_id', ids);
    const reportsByInterview = {};
    (reports || []).forEach((r) => {
      reportsByInterview[r.interview_id] = r;
    });
    return interviews.map((row) =>
      mapInterviewRowToHistoryItem(row, reportsByInterview[row.id])
    );
  } catch (err) {
    console.warn('[Supabase] history fetch failed:', err?.message || err);
    return null;
  }
}
