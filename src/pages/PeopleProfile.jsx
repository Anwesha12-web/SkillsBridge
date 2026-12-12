import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  BadgeCheck,
  Clock,
  Globe2,
  GraduationCap,
  MapPin,
  MessageSquarePlus,
  Star,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { computeMatch } from '../lib/match'
import { FORMATS } from '../lib/demoData'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import { Badge, CategoryBadge } from '../components/ui/Badge'
import MatchRing from '../components/MatchRing'
import RequestModal from '../components/RequestModal'
import { EmptyState } from '../components/ui/State'

const formatLabel = (id) => FORMATS.find((f) => f.id === id)?.label || 'Flexible'

export default function PeopleProfile() {
  const { id } = useParams()
  const { users, currentUser } = useApp()
  const [open, setOpen] = useState(false)

  const user = users.find((u) => u.id === id)
  if (!user) {
    return (
      <EmptyState
        title="Member not found"
        description="This profile may have been removed."
        action={<Button to="/explore">Back to explore</Button>}
      />
    )
  }
  if (user.id === currentUser.id) return <Navigate to="/profile" replace />

  const match = computeMatch(currentUser, user)

  return (
    <div className="space-y-6">
      <Link
        to="/explore"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-violet-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back to explore
      </Link>

      <div className="card overflow-hidden">
        <div className="h-28 bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-500" />
        <div className="px-5 pb-5 sm:px-7 sm:pb-7">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <span className="w-fit rounded-full ring-4 ring-white">
              <Avatar name={user.name} color={user.avatarColor} size="xl" />
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {match.score > 0 && (
                <div className="flex items-center gap-2 rounded-xl bg-violet-50 px-3 py-2">
                  <MatchRing score={match.score} size={40} />
                  <span className="text-xs font-semibold text-violet-700">match with you</span>
                </div>
              )}
              <Button onClick={() => setOpen(true)} disabled={!(user.offers || []).length}>
                <MessageSquarePlus className="h-4 w-4" /> Request exchange
              </Button>
            </div>
          </div>

          <div className="mt-4">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight text-ink">{user.name}</h1>
              {user.verified && <BadgeCheck className="h-5 w-5 text-violet-600" />}
            </div>
            <p className="text-sm text-slate-500">{user.headline}</p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            {user.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-500" /> {user.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              {user.rating > 0 ? user.rating.toFixed(1) : 'New'} ({user.exchanges} exchanges)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-500" /> {user.availability}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-4 w-4 text-slate-500" /> {(user.languages || []).join(', ')}
            </span>
          </div>

          {user.bio && <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-600">{user.bio}</p>}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-ink">
              <GraduationCap className="h-5 w-5 text-violet-600" /> Skills {user.name.split(' ')[0]} teaches
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(user.offers || []).map((o) => (
                <div key={o.id} className="card p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-ink">{o.skill}</h3>
                    <Badge tone="violet">{o.level}</Badge>
                  </div>
                  <CategoryBadge category={o.category} className="mt-2" />
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{o.description}</p>
                  <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> {formatLabel(o.format)} · {o.availability}
                  </p>
                </div>
              ))}
              {!(user.offers || []).length && (
                <p className="text-sm text-slate-500">No skills listed yet.</p>
              )}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-lg font-bold text-ink">Wants to learn</h2>
            <div className="flex flex-wrap gap-2">
              {(user.wants || []).map((w) => (
                <span
                  key={w.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                >
                  <span className="font-medium text-slate-700">{w.skill}</span>
                  <span className="text-[11px] font-semibold text-slate-500">{w.priority}</span>
                </span>
              ))}
              {!(user.wants || []).length && (
                <p className="text-sm text-slate-500">No learning goals listed yet.</p>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-5">
            <h3 className="text-sm font-bold text-ink">Why you match</h3>
            {match.reasons.length ? (
              <ul className="mt-3 space-y-2">
                {match.reasons.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500" />
                    {r.label}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                Add learning goals to see how you and {user.name.split(' ')[0]} align.
              </p>
            )}
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-bold text-ink">Exchange formats</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[...new Set((user.offers || []).map((o) => o.format))].map((f) => (
                <Badge key={f} tone="slate">{formatLabel(f)}</Badge>
              ))}
              {!(user.offers || []).length && <p className="text-sm text-slate-500">—</p>}
            </div>
            <h3 className="mt-5 text-sm font-bold text-ink">Skill categories</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {[...new Set((user.offers || []).map((o) => o.category))].map((c) => (
                <CategoryBadge key={c} category={c} />
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-500">Member since {user.joinedAt}</p>
          </div>
        </div>
      </div>

      <RequestModal open={open} onClose={() => setOpen(false)} target={user} />
    </div>
  )
}
