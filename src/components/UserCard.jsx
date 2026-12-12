import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, MessageSquarePlus, Star } from 'lucide-react'
import Avatar from './ui/Avatar'
import { Badge } from './ui/Badge'
import MatchRing from './MatchRing'
import RequestModal from './RequestModal'

export default function UserCard({ user, match, showMatch = false, className = '' }) {
  const [open, setOpen] = useState(false)
  const topOffers = (user.offers || []).slice(0, 2)

  return (
    <>
      <article
        className={`card group flex h-full flex-col p-5 transition hover:-translate-y-0.5 hover:shadow-lift ${className}`}
      >
        <div className="flex items-start gap-3">
          <Avatar name={user.name} color={user.avatarColor} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-[15px] font-bold text-ink">{user.name}</h3>
              {user.verified && (
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700"
                  title="Verified member"
                >
                  ✓
                </span>
              )}
            </div>
            <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-slate-500">
              {user.headline || 'New member — say hello 👋'}
            </p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
              {user.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3" /> {user.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {user.rating > 0 ? user.rating.toFixed(1) : 'New'} · {user.exchanges} exchanges
              </span>
            </div>
          </div>
          {showMatch && match != null && <MatchRing score={match.score} size={54} />}
        </div>

        {showMatch && match?.teachMe?.length > 0 && (
          <div className="mt-3 rounded-xl bg-violet-50 px-3 py-2 text-[12px] font-medium text-violet-700">
            Teaches you {match.teachMe.map((s) => s.skill).join(' & ')}
          </div>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {topOffers.map((o) => (
            <span
              key={o.id}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700"
            >
              {o.skill}
              <span className="text-slate-500">· {o.level}</span>
            </span>
          ))}
          {(user.offers || []).length > 2 && (
            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500">
              +{user.offers.length - 2}
            </span>
          )}
          {(user.offers || []).length === 0 && (
            <span className="text-[11px] text-slate-500">No skills listed yet</span>
          )}
        </div>

        {showMatch && match?.reasons?.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {match.reasons
              .filter((r) => !(match.teachMe?.length && r.type === 'teach'))
              .slice(0, 2)
              .map((r, i) => (
                <Badge key={i} tone={r.type === 'teach' ? 'violet' : 'slate'}>
                  {r.label}
                </Badge>
              ))}
          </div>
        )}

        <div className="mt-auto flex items-center gap-2 pt-4">
          <Link
            to={`/people/${user.id}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white text-[13px] font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            View profile <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen(true)}
            disabled={!(user.offers || []).length}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 text-[13px] font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" /> Exchange
          </button>
        </div>
      </article>

      <RequestModal open={open} onClose={() => setOpen(false)} target={user} />
    </>
  )
}
