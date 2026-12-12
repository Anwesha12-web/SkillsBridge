import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Production vs demo separation.
 * When both env vars are present we use Supabase Auth.
 * Otherwise the app runs a complete local demo (localStorage) so every
 * feature is testable without credentials.
 */
export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey, {
      auth: { persistSession: true, autoRefreshToken: true },
    })
  : null

export const AUTH_MODE = isSupabaseConfigured ? 'supabase' : 'demo'
