import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { rankMatches } from '../lib/match'
import { AVAILABILITY_OPTIONS, CATEGORIES, FORMATS, LEVELS } from '../lib/demoData'
import UserCard from '../components/UserCard'
import { EmptyState } from '../components/ui/State'
import Button from '../components/ui/Button'

const sortOptions = [
  { id: 'match', label: 'Best match' },
  { id: 'rating', label: 'Highest rated' },
  { id: 'exchanges', label: 'Most exchanges' },
  { id: 'name', label: 'Name (A–Z)' },
]

export default function Explore() {
  const { currentUser, users } = useApp()
  const [params, setParams] = useSearchParams()

  const [q, setQ] = useState('')
  const [category, setCategory] = useState(params.get('category') || 'all')
  const [level, setLevel] = useState('all')
  const [format, setFormat] = useState('all')
  const [availability, setAvailability] = useState('all')
  const [sort, setSort] = useState('match')
  const [showFilters, setShowFilters] = useState(false)

  const ranked = useMemo(() => {
    const map = new Map(rankMatches(currentUser, users).map((m) => [m.user.id, m]))
    return users
      .filter((u) => u.id !== currentUser.id)
      .map((u) => ({ user: u, match: map.get(u.id) }))
  }, [currentUser, users])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    let list = ranked.filter(({ user }) => {
      if (term) {
        const hay = [
          user.name,
          user.headline,
          user.bio,
          user.location,
          ...(user.offers || []).map((o) => o.skill),
          ...(user.wants || []).map((w) => w.skill),
        ]
          .join(' ')
          .toLowerCase()
        if (!hay.includes(term)) return false
      }
      if (category !== 'all' && !(user.offers || []).some((o) => o.category === category)) return false
      if (level !== 'all' && !(user.offers || []).some((o) => o.level === level)) return false
      if (format !== 'all' && !(user.offers || []).some((o) => o.format === format)) return false
      if (
        availability !== 'all' &&
        user.availability !== availability &&
        !(user.offers || []).some((o) => o.availability === availability)
      )
        return false
      return true
    })

    list = [...list].sort((a, b) => {
      if (sort === 'rating') return (b.user.rating || 0) - (a.user.rating || 0)
      if (sort === 'exchanges') return (b.user.exchanges || 0) - (a.user.exchanges || 0)
      if (sort === 'name') return a.user.name.localeCompare(b.user.name)
      return (b.match?.score || 0) - (a.match?.score || 0)
    })
    return list
  }, [ranked, q, category, level, format, availability, sort])

  const activeFilters =
    (category !== 'all' ? 1 : 0) +
    (level !== 'all' ? 1 : 0) +
    (format !== 'all' ? 1 : 0) +
    (availability !== 'all' ? 1 : 0)

  const reset = () => {
    setQ('')
    setCategory('all')
    setLevel('all')
    setFormat('all')
    setAvailability('all')
    setSort('match')
    setParams({})
  }

  const chooseCategory = (id) => {
    setCategory(id)
    if (id === 'all') setParams({})
    else setParams({ category: id })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Explore talent
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find someone who teaches what you want to learn. {users.length - 1} members available.
        </p>
      </div>

      {/* search + filter bar */}
      <div className="card p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, skill, or location…"
              aria-label="Search talent"
              className="input-base pl-10"
            />
            {q && (
              <button
                onClick={() => setQ('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex gap-2">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort by"
              className="input-base w-auto min-w-[150px]"
            >
              {sortOptions.map((o) => (
                <option key={o.id} value={o.id}>
                  Sort: {o.label}
                </option>
              ))}
            </select>
            <button
              onClick={() => setShowFilters((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilters > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1 text-[11px] font-bold text-white">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* category chips */}
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            onClick={() => chooseCategory('all')}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              category === 'all'
                ? 'bg-violet-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All skills
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => chooseCategory(c.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                category === c.id
                  ? 'bg-violet-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {showFilters && (
          <div className="mt-4 grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-3">
            <div>
              <label className="label-base text-xs" htmlFor="f-level">Level</label>
              <select id="f-level" value={level} onChange={(e) => setLevel(e.target.value)} className="input-base">
                <option value="all">Any level</option>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-base text-xs" htmlFor="f-format">Format</label>
              <select id="f-format" value={format} onChange={(e) => setFormat(e.target.value)} className="input-base">
                <option value="all">Any format</option>
                {FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>{f.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-base text-xs" htmlFor="f-avail">Availability</label>
              <select id="f-avail" value={availability} onChange={(e) => setAvailability(e.target.value)} className="input-base">
                <option value="all">Any time</option>
                {AVAILABILITY_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          <span className="font-semibold text-ink">{filtered.length}</span> member
          {filtered.length === 1 ? '' : 's'} found
        </p>
        {(activeFilters > 0 || q) && (
          <button onClick={reset} className="text-sm font-semibold text-violet-600 hover:text-violet-700">
            Clear all
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No members match those filters"
          description="Try a broader search term or clear the filters to see everyone."
          action={<Button variant="secondary" onClick={reset}>Clear filters</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map(({ user, match }) => (
            <UserCard key={user.id} user={user} match={match} showMatch={sort === 'match'} />
          ))}
        </div>
      )}
    </div>
  )
}
