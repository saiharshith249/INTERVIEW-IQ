import { createClient } from '@supabase/supabase-js';

// Supabase client for the Interview IQ frontend (Vite + React).
// Uses the publishable key only — safe for client-side use, Row Level
// Security applies. Server-side/admin work needs the secret key instead.
//
// Env vars (see .env.example):
//   VITE_SUPABASE_URL
//   VITE_SUPABASE_PUBLISHABLE_KEY

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  console.warn(
    '[Supabase] VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY not set — Supabase is not connected.'
  );
}

// null when not configured, so the app keeps working in Local Prototype Mode.
export const supabase =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;

export const isSupabaseConfigured = () => supabase !== null;
