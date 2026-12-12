import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Check,
  CheckCheck,
  Inbox,
  MessageSquare,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import { Badge, StatusBadge } from '../components/ui/Badge'
import { EmptyState } from '../components/ui/State'

function timeAgo(iso) {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  if (days < 30) return `${days}d ago`
  return new Date(iso).toLocaleDateString()
}

export default function Requests() {
  const { currentUser, requests, getUser, respondRequest } = useApp()
  const { toast } = useToast()
  const [tab, setTab] = useState('incoming')

  const incoming = requests
    .filter((r) => r.toId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const outgoing = requests
    .filter((r) => r.fromId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  const list = tab === 'incoming' ? incoming : outgoing

  const act = (request, status, message, type = 'success') => {
    respondRequest(request.id, status)
    toast(message, type)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Exchanges</h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage incoming requests and the exchanges you have proposed.
        </p>
      </div>

      <div className="flex gap-2">
        {[
          { id: 'incoming', label: 'Incoming', count: incoming.filter((r) => r.status === 'pending').length },
          { id: 'outgoing', label: 'Outgoing', count: outgoing.filter((r) => r.status === 'pending').length },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === t.id
                ? 'bg-navy-900 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50'
            }`}
          >
            {t.label}
            {t.count > 0 && (
              <span
                className={`flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                  tab === t.id ? 'bg-white/20 text-white' : 'bg-violet-100 text-violet-700'
                }`}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title={tab === 'incoming' ? 'No incoming requests yet' : 'You have not sent any requests'}
          description={
            tab === 'incoming'
              ? 'Complete your profile and list skills so others can find you.'
              : 'Browse talent and propose a skill swap to get started.'
          }
          action={<Button to={tab === 'incoming' ? '/profile' : '/matches'}>{tab === 'incoming' ? 'Edit profile' : 'Find matches'}</Button>}
        />
      ) : (
        <div className="space-y-4">
          {list.map((r) => {
            const other = getUser(tab === 'incoming' ? r.fromId : r.toId)
            const Direction = tab === 'incoming' ? ArrowDownLeft : ArrowUpRight
            return (
              <article key={r.id} className="card p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <Avatar name={other?.name} color={other?.avatarColor} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        to={`/people/${other?.id}`}
                        className="font-bold text-ink hover:text-violet-600"
                      >
                        {other?.name || 'Member'}
                      </Link>
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">
                        <Direction className="h-3 w-3" />
                        {tab === 'incoming' ? 'Incoming' : 'Sent'}
                      </span>
                      <StatusBadge status={r.status} />
                      <span className="text-[11px] text-slate-400">{timeAgo(r.createdAt)}</span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
                      <span className="text-slate-500">Wants to learn</span>
                      <Badge tone="violet">{r.skill}</Badge>
                      {r.offerSkill && (
                        <>
                          <span className="text-slate-500">and offers</span>
                          <Badge tone="green">{r.offerSkill}</Badge>
                        </>
                      )}
                    </div>

                    {r.message && (
                      <p className="mt-3 flex gap-2 rounded-xl bg-slate-50 p-3 text-sm leading-relaxed text-slate-600">
                        <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                        {r.message}
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap gap-2">
                      {tab === 'incoming' && r.status === 'pending' && (
                        <>
                          <Button
                            size="sm"
                            variant="success"
                            onClick={() => act(r, 'accepted', `Exchange with ${other?.name} accepted.`)}
                          >
                            <Check className="h-4 w-4" /> Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => act(r, 'declined', 'Request declined.', 'info')}
                          >
                            <X className="h-4 w-4" /> Decline
                          </Button>
                        </>
                      )}
                      {tab === 'incoming' && r.status === 'accepted' && (
                        <Button
                          size="sm"
                          variant="soft"
                          onClick={() => act(r, 'completed', 'Exchange marked complete. Nice work!')}
                        >
                          <CheckCheck className="h-4 w-4" /> Mark complete
                        </Button>
                      )}
                      {tab === 'outgoing' && r.status === 'pending' && (
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => act(r, 'cancelled', 'Request withdrawn.', 'info')}
                        >
                          Withdraw request
                        </Button>
                      )}
                      {tab === 'outgoing' && r.status === 'accepted' && (
                        <Button
                          size="sm"
                          variant="soft"
                          onClick={() => act(r, 'completed', 'Exchange marked complete.')}
                        >
                          <CheckCheck className="h-4 w-4" /> Mark complete
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" to={`/people/${other?.id}`}>
                        View profile
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
