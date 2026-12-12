import { supabase, isSupabaseConfigured } from './supabase'

/**
 * Production data layer (Supabase / Postgres).
 *
 * Every function is defensive: when Supabase is not configured, or a query
 * fails (missing table, RLS denial, offline), it returns null and the app
 * keeps working on its local demo store. This keeps the demo reliable while
 * still providing a real database integration path.
 *
 * See README.md for the SQL schema these helpers expect.
 */

const profileToRow = (user, authId) => ({
  id: user.id,
  auth_id: authId || null,
  email: user.email,
  name: user.name,
  headline: user.headline || '',
  bio: user.bio || '',
  location: user.location || '',
  timezone: user.timezone || '',
  availability: user.availability || 'Flexible',
  languages: user.languages || [],
  avatar_color: user.avatarColor || 'violet',
  offers: user.offers || [],
  wants: user.wants || [],
  rating: user.rating || 0,
  exchanges: user.exchanges || 0,
  joined_at: user.joinedAt || new Date().toISOString().slice(0, 10),
  verified: Boolean(user.verified),
})

const rowToProfile = (row) => ({
  id: row.id,
  name: row.name,
  email: row.email,
  password: null,
  headline: row.headline || '',
  bio: row.bio || '',
  location: row.location || '',
  timezone: row.timezone || '',
  availability: row.availability || 'Flexible',
  languages: row.languages || [],
  avatarColor: row.avatar_color || 'violet',
  offers: row.offers || [],
  wants: row.wants || [],
  rating: Number(row.rating) || 0,
  exchanges: row.exchanges || 0,
  joinedAt: row.joined_at,
  verified: Boolean(row.verified),
  __remote: true,
})

export async function fetchProfiles() {
  if (!isSupabaseConfigured) return null
  try {
    const { data, error } = await supabase.from('profiles').select('*').limit(500)
    if (error || !Array.isArray(data)) return null
    return data.map(rowToProfile)
  } catch {
    return null
  }
}

export async function upsertProfile(user, authId) {
  if (!isSupabaseConfigured || !user) return false
  try {
    const row = profileToRow(user, authId)
    const { error } = await supabase.from('profiles').upsert(row, { onConflict: 'id' })
    return !error
  } catch {
    return false
  }
}

export async function fetchRequests() {
  if (!isSupabaseConfigured) return null
  try {
    const { data, error } = await supabase
      .from('exchange_requests')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500)
    if (error || !Array.isArray(data)) return null
    return data.map((r) => ({
      id: r.id,
      fromId: r.from_id,
      toId: r.to_id,
      skill: r.skill,
      offerSkill: r.offer_skill || '',
      message: r.message || '',
      status: r.status || 'pending',
      createdAt: r.created_at,
      __remote: true,
    }))
  } catch {
    return null
  }
}

export async function upsertRequest(request) {
  if (!isSupabaseConfigured || !request) return false
  try {
    const { error } = await supabase.from('exchange_requests').upsert(
      {
        id: request.id,
        from_id: request.fromId,
        to_id: request.toId,
        skill: request.skill,
        offer_skill: request.offerSkill || '',
        message: request.message || '',
        status: request.status || 'pending',
        created_at: request.createdAt,
      },
      { onConflict: 'id' },
    )
    return !error
  } catch {
    return false
  }
}

export async function updateRequestStatus(id, status) {
  if (!isSupabaseConfigured) return false
  try {
    const { error } = await supabase
      .from('exchange_requests')
      .update({ status })
      .eq('id', id)
    return !error
  } catch {
    return false
  }
}
