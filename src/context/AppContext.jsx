import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { isSupabaseConfigured, supabase, AUTH_MODE } from '../lib/supabase'
import {
  fetchProfiles,
  fetchRequests,
  upsertProfile,
  upsertRequest,
  updateRequestStatus,
} from '../lib/supabaseData'
import { loadDemoRequests, loadDemoUsers } from '../lib/demoData'

const AppContext = createContext(null)

const LS_USERS = 'skillbridge.users.v1'
const LS_REQUESTS = 'skillbridge.requests.v1'
const LS_SESSION = 'skillbridge.session.v1'

function readSession() {
  try {
    return JSON.parse(localStorage.getItem(LS_SESSION) || 'null')
  } catch {
    return null
  }
}

function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full / private mode — app still runs in memory */
  }
}

const newId = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`

export function AppProvider({ children }) {
  const [users, setUsers] = useState(loadDemoUsers)
  const [requests, setRequests] = useState(loadDemoRequests)
  const [session, setSession] = useState(readSession)
  const [booting, setBooting] = useState(isSupabaseConfigured)
  const firstRun = useRef(true)
  const lastSynced = useRef('')

  const hydrateRemote = useCallback(async () => {
    if (!isSupabaseConfigured) return
    const [remoteUsers, remoteRequests] = await Promise.all([fetchProfiles(), fetchRequests()])
    if (remoteUsers && remoteUsers.length) {
      setUsers((prev) => {
        const byEmail = new Map(prev.map((u) => [u.email.toLowerCase(), u]))
        remoteUsers.forEach((u) => {
          const existing = byEmail.get(u.email.toLowerCase())
          byEmail.set(u.email.toLowerCase(), { ...(existing || {}), ...u })
        })
        return [...byEmail.values()]
      })
    }
    if (remoteRequests && remoteRequests.length) {
      setRequests((prev) => {
        const byId = new Map(prev.map((r) => [r.id, r]))
        remoteRequests.forEach((r) => byId.set(r.id, { ...(byId.get(r.id) || {}), ...r }))
        return [...byId.values()]
      })
    }
  }, [])

  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false
      return
    }
    persist(LS_USERS, users)
  }, [users])

  useEffect(() => {
    persist(LS_REQUESTS, requests)
  }, [requests])

  useEffect(() => {
    persist(LS_SESSION, session)
  }, [session])

  // Restore a Supabase session on reload (production mode only).
  useEffect(() => {
    if (!isSupabaseConfigured) return
    let active = true
    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (!active) return
        const sbUser = data?.session?.user
        if (sbUser) {
          const mapped = ensureSupabaseProfile(sbUser)
          setSession({ userId: mapped, email: sbUser.email, mode: 'supabase', authId: sbUser.id })
          void hydrateRemote()
        }
      })
      .catch(() => {})
      .finally(() => active && setBooting(false))
    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const ensureSupabaseProfile = useCallback(
    (sbUser) => {
      const email = (sbUser.email || '').toLowerCase()
      const existing = users.find((u) => u.email.toLowerCase() === email)
      if (existing) return existing.id

      const id = `sb_${sbUser.id}`
      const name =
        sbUser.user_metadata?.full_name ||
        sbUser.user_metadata?.name ||
        email.split('@')[0] ||
        'Member'
      setUsers((prev) =>
        prev.some((u) => u.id === id)
          ? prev
          : [
              ...prev,
              {
                id,
                name,
                email,
                password: null,
                headline: '',
                bio: '',
                location: '',
                timezone: 'GMT+0',
                availability: 'Flexible',
                languages: ['English'],
                avatarColor: 'violet',
                rating: 0,
                exchanges: 0,
                joinedAt: new Date().toISOString().slice(0, 10),
                verified: false,
                offers: [],
                wants: [],
              },
            ],
      )
      return id
    },
    [users],
  )

  const currentUser = useMemo(
    () => users.find((u) => u.id === session?.userId) || null,
    [users, session],
  )

  // Push local profile edits to Supabase (production mode only).
  useEffect(() => {
    if (!isSupabaseConfigured || !currentUser) return
    const payload = JSON.stringify(currentUser)
    if (payload === lastSynced.current) return
    lastSynced.current = payload
    void upsertProfile(currentUser, session?.authId)
  }, [currentUser, session])

  const login = useCallback(
    async (email, password) => {
      const clean = (email || '').trim().toLowerCase()
      if (!clean || !password) return { ok: false, error: 'Enter your email and password.' }

      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: clean,
          password,
        })
        if (error) return { ok: false, error: error.message }
        const id = ensureSupabaseProfile(data.user)
        setSession({ userId: id, email: clean, mode: 'supabase', authId: data.user?.id })
        void hydrateRemote()
        return { ok: true }
      }

      const match = users.find((u) => u.email.toLowerCase() === clean)
      if (!match) return { ok: false, error: 'No account found for that email.' }
      if (match.password !== password) return { ok: false, error: 'Incorrect password.' }
      setSession({ userId: match.id, email: match.email, mode: 'demo' })
      return { ok: true }
    },
    [users, ensureSupabaseProfile],
  )

  const register = useCallback(
    async ({ name, email, password }) => {
      const clean = (email || '').trim().toLowerCase()
      if (!name?.trim()) return { ok: false, error: 'Please enter your name.' }
      if (!clean) return { ok: false, error: 'Please enter your email.' }
      if (!password || password.length < 6)
        return { ok: false, error: 'Password must be at least 6 characters.' }
      if (users.some((u) => u.email.toLowerCase() === clean))
        return { ok: false, error: 'An account with that email already exists.' }

      if (isSupabaseConfigured) {
        const { data, error } = await supabase.auth.signUp({
          email: clean,
          password,
          options: { data: { full_name: name.trim() } },
        })
        if (error) return { ok: false, error: error.message }
        if (!data.session) {
          return {
            ok: false,
            error: 'Check your inbox to confirm your email, then sign in.',
          }
        }
        const id = ensureSupabaseProfile(data.user)
        setSession({ userId: id, email: clean, mode: 'supabase', authId: data.user?.id })
        void hydrateRemote()
        return { ok: true }
      }

      const palette = ['violet', 'indigo', 'rose', 'emerald', 'amber', 'cyan', 'pink', 'teal']
      const user = {
        id: newId('u'),
        name: name.trim(),
        email: clean,
        password,
        headline: '',
        bio: '',
        location: '',
        timezone: 'GMT+0',
        availability: 'Flexible',
        languages: ['English'],
        avatarColor: palette[Math.floor(Math.random() * palette.length)],
        rating: 0,
        exchanges: 0,
        joinedAt: new Date().toISOString().slice(0, 10),
        verified: false,
        offers: [],
        wants: [],
      }
      setUsers((prev) => [...prev, user])
      setSession({ userId: user.id, email: clean, mode: 'demo' })
      return { ok: true }
    },
    [users, ensureSupabaseProfile],
  )

  const logout = useCallback(async () => {
    if (isSupabaseConfigured && session?.mode === 'supabase') {
      await supabase.auth.signOut().catch(() => {})
    }
    setSession(null)
  }, [session])

  const updateProfile = useCallback(
    (patch) => {
      if (!currentUser) return
      setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? { ...u, ...patch } : u)))
    },
    [currentUser],
  )

  const addOffer = useCallback(
    (offer) => {
      if (!currentUser) return
      const record = { ...offer, id: newId('o') }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id ? { ...u, offers: [record, ...(u.offers || [])] } : u,
        ),
      )
      return record
    },
    [currentUser],
  )

  const removeOffer = useCallback(
    (offerId) => {
      if (!currentUser) return
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, offers: (u.offers || []).filter((o) => o.id !== offerId) }
            : u,
        ),
      )
    },
    [currentUser],
  )

  const addWant = useCallback(
    (want) => {
      if (!currentUser) return
      const record = { ...want, id: newId('w') }
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id ? { ...u, wants: [record, ...(u.wants || [])] } : u,
        ),
      )
      return record
    },
    [currentUser],
  )

  const removeWant = useCallback(
    (wantId) => {
      if (!currentUser) return
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id
            ? { ...u, wants: (u.wants || []).filter((w) => w.id !== wantId) }
            : u,
        ),
      )
    },
    [currentUser],
  )

  const sendRequest = useCallback(
    ({ toId, skill, offerSkill, message }) => {
      if (!currentUser) return { ok: false, error: 'You must be signed in.' }
      if (!toId || !skill) return { ok: false, error: 'Choose a skill to request.' }
      const dup = requests.find(
        (r) =>
          r.fromId === currentUser.id &&
          r.toId === toId &&
          r.skill.toLowerCase() === skill.toLowerCase() &&
          ['pending', 'accepted'].includes(r.status),
      )
      if (dup) return { ok: false, error: 'You already have an open request for that skill.' }

      const record = {
        id: newId('r'),
        fromId: currentUser.id,
        toId,
        skill,
        offerSkill: offerSkill || '',
        message: message?.trim() || '',
        status: 'pending',
        createdAt: new Date().toISOString(),
      }
      setRequests((prev) => [record, ...prev])
      void upsertRequest(record)
      return { ok: true, record }
    },
    [currentUser, requests],
  )

  const respondRequest = useCallback((requestId, status) => {
    setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status } : r)))
    void updateRequestStatus(requestId, status)
  }, [])

  const getUser = useCallback((id) => users.find((u) => u.id === id) || null, [users])

  const value = useMemo(
    () => ({
      users,
      requests,
      session,
      currentUser,
      booting,
      authMode: AUTH_MODE,
      isSupabaseConfigured,
      login,
      register,
      logout,
      updateProfile,
      addOffer,
      removeOffer,
      addWant,
      removeWant,
      sendRequest,
      respondRequest,
      getUser,
    }),
    [
      users,
      requests,
      session,
      currentUser,
      booting,
      login,
      register,
      logout,
      updateProfile,
      addOffer,
      removeOffer,
      addWant,
      removeWant,
      sendRequest,
      respondRequest,
      getUser,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
