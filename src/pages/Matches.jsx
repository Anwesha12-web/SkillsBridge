import { useMemo, useState } from 'react'
import { Info, Sparkles, Users } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { rankMatches } from '../lib/match'
import UserCard from '../components/UserCard'
import { EmptyState } from '../components/ui/State'
import Button from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'

const tabs = [
  { id: 'all', label: 'All matches' },
  { id: 'teach', label: 'Teaches what I want' },
  { id: 'barter', label: 'Mutual swap' },
]

const weights = [
  { label: 'Skill overlap', pct: 52 },
  { label: 'Reciprocity', pct: 24 },
  { label: 'Category affinity', pct: 10 },
  { label: 'Rating', pct: 8 },
  { label: 'Availability', pct: 6 },
]

export default function Matches() {
  const { currentUser, users } = useApp()
  const [tab, setTab] = useState('all')

  const ranked = useMemo(
    () =>
      rankMatches(currentUser, users).filter(
        (m) => m.teachMe.length > 0 || m.learnFromMe.length > 0,
      ),
    [currentUser, users],
  )

  const filtered = ranked.filter((m) => {
    if (tab === 'teach') return m.teachMe.length > 0
    if (tab === 'barter') return m.teachMe.length > 0 && m.learnFromMe.length > 0
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Smart matches
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Ranked by what they teach, what they want from you, and availability.
          </p>
        </div>
        <Badge tone="violet">
          <Sparkles className="h-3.5 w-3.5" />{' '}
          {ranked.filter((m) => m.score >= 50).length} strong matches
        </Badge>
      </div>

      {/* scoring explainer */}
      <div className="card p-5 sm:p-6">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="shrink-0 sm:max-w-xs">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Info className="h-4 w-4 text-violet-600" /> How we score matches
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              A transparent, weighted score — no black box. Every card shows the reasons behind its
              number.
            </p>
          </div>
          <div className="grid flex-1 gap-3 sm:grid-cols-2">
            {weights.map((w) => (
              <div key={w.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-600">{w.label}</span>
                  <span className="font-bold text-ink">{w.pct}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500"
                    style={{ width: `${w.pct * 1.8}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === t.id
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matches in this view"
          description="Add more learning goals or try a different tab."
          action={<Button to="/learn">Add a learning goal</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((m) => (
            <UserCard key={m.user.id} user={m.user} match={m} showMatch />
          ))}
        </div>
      )}
    </div>
  )
}
