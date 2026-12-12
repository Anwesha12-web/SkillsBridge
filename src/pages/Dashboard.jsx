import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  GraduationCap,
  Inbox,
  Megaphone,
  Sparkles,
  TrendingUp,
  UserCheck,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { rankMatches } from '../lib/match'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Badge, StatusBadge } from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Avatar from '../components/ui/Avatar'
import UserCard from '../components/UserCard'
import { EmptyState } from '../components/ui/State'

function Stat({ icon: Icon, label, value, hint, tone }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
          <Icon className="h-5 w-5" />
        </span>
        {hint && <span className="text-[11px] font-medium text-slate-400">{hint}</span>}
      </div>
      <p className="mt-3 text-2xl font-extrabold text-ink">{value}</p>
      <p className="text-[13px] text-slate-500">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  const { currentUser, users, requests, getUser } = useApp()
  const navigate = useNavigate()

  const matches = rankMatches(currentUser, users).filter(
    (m) => m.score > 0 && (m.teachMe.length > 0 || m.learnFromMe.length > 0),
  )
  const incoming = requests.filter((r) => r.toId === currentUser.id)
  const outgoing = requests.filter((r) => r.fromId === currentUser.id)
  const pendingIncoming = incoming.filter((r) => r.status === 'pending')
  const active = [...incoming, ...outgoing].filter((r) => r.status === 'accepted')

  const completeness = (() => {
    const checks = [
      currentUser.name,
      currentUser.headline,
      currentUser.bio,
      currentUser.location,
      (currentUser.offers || []).length > 0,
      (currentUser.wants || []).length > 0,
      (currentUser.languages || []).length > 0,
    ]
    return Math.round((checks.filter(Boolean).length / checks.length) * 100)
  })()

  return (
    <div className="space-y-6">
      {/* header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-violet-600">
            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Welcome back, {currentUser.name.split(' ')[0]} 👋
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            You have {pendingIncoming.length} new request{pendingIncoming.length === 1 ? '' : 's'} and{' '}
            {matches.length} potential matches.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" to="/learn" size="sm">
            <GraduationCap className="h-4 w-4" /> Learn a skill
          </Button>
          <Button to="/offer" size="sm">
            <Megaphone className="h-4 w-4" /> Offer a skill
          </Button>
        </div>
      </div>

      {/* stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat
          icon={Megaphone}
          label="Skills you offer"
          value={(currentUser.offers || []).length}
          hint="Teaching"
          tone="bg-violet-50 text-violet-600"
        />
        <Stat
          icon={GraduationCap}
          label="Skills you want"
          value={(currentUser.wants || []).length}
          hint="Learning"
          tone="bg-indigo-50 text-indigo-600"
        />
        <Stat
          icon={Sparkles}
          label="Smart matches"
          value={matches.length}
          hint="Ranked"
          tone="bg-sky-50 text-sky-600"
        />
        <Stat
          icon={Inbox}
          label="Pending requests"
          value={pendingIncoming.length}
          hint="Action needed"
          tone="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* top matches */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Top matches for you"
              subtitle="Ranked by skill fit, reciprocity and availability"
              action={
                <Button variant="ghost" size="sm" to="/matches">
                  View all <ArrowRight className="h-4 w-4" />
                </Button>
              }
            />
            <CardBody>
              {matches.length === 0 ? (
                <EmptyState
                  icon={Sparkles}
                  title="No matches yet"
                  description="Add the skills you want to learn and we will find people who can teach them."
                  action={<Button to="/learn">Add a learning goal</Button>}
                />
              ) : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {matches.slice(0, 2).map((m) => (
                    <UserCard key={m.user.id} user={m.user} match={m} showMatch />
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>

        {/* side column */}
        <div className="space-y-6">
          <Card>
            <CardHeader title="Profile strength" subtitle="Complete profiles get more swaps" />
            <CardBody>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-extrabold text-ink">{completeness}%</p>
                <Badge tone={completeness >= 80 ? 'green' : completeness >= 50 ? 'amber' : 'rose'}>
                  {completeness >= 80 ? 'Strong' : completeness >= 50 ? 'Getting there' : 'Needs work'}
                </Badge>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-700"
                  style={{ width: `${completeness}%` }}
                />
              </div>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  { done: !!currentUser.headline, label: 'Add a headline' },
                  { done: !!currentUser.bio, label: 'Write a short bio' },
                  { done: (currentUser.offers || []).length > 0, label: 'List a skill you teach' },
                  { done: (currentUser.wants || []).length > 0, label: 'Add a learning goal' },
                ].map((c) => (
                  <li key={c.label} className="flex items-center gap-2 text-slate-600">
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${
                        c.done ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {c.done ? '✓' : '·'}
                    </span>
                    <span className={c.done ? 'line-through decoration-slate-300' : ''}>{c.label}</span>
                  </li>
                ))}
              </ul>
              <Button variant="secondary" size="sm" to="/profile" className="mt-4 w-full">
                <UserCheck className="h-4 w-4" /> Edit profile
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader
              title="Recent requests"
              action={
                <Button variant="ghost" size="sm" to="/requests">
                  All
                </Button>
              }
            />
            <CardBody className="space-y-3">
              {incoming.length === 0 ? (
                <p className="py-4 text-center text-sm text-slate-500">No requests yet.</p>
              ) : (
                incoming.slice(0, 3).map((r) => {
                  const other = getUser(r.fromId)
                  return (
                    <div key={r.id} className="flex items-center gap-3">
                      <Avatar name={other?.name} color={other?.avatarColor} size="xs" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-ink">
                          {other?.name || 'Member'}
                        </p>
                        <p className="truncate text-[11px] text-slate-500">
                          Wants to learn <span className="font-medium">{r.skill}</span>
                        </p>
                      </div>
                      <StatusBadge status={r.status} />
                    </div>
                  )
                })
              )}
              {active.length > 0 && (
                <div className="mt-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-800">
                  <TrendingUp className="mr-1 inline h-3.5 w-3.5" />
                  {active.length} active exchange{active.length === 1 ? '' : 's'} in progress
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* active exchanges strip */}
      {active.length > 0 && (
        <Card>
          <CardHeader
            title="Active exchanges"
            subtitle="Keep the momentum going"
            action={
              <Button variant="ghost" size="sm" to="/requests">
                Manage
              </Button>
            }
          />
          <CardBody>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {active.slice(0, 3).map((r) => {
                const other = getUser(r.fromId === currentUser.id ? r.toId : r.fromId)
                return (
                  <div key={r.id} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                    <Avatar name={other?.name} color={other?.avatarColor} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{other?.name}</p>
                      <p className="flex items-center gap-1 truncate text-[11px] text-slate-500">
                        <Clock className="h-3 w-3" /> {r.skill}
                      </p>
                    </div>
                    <Badge tone="green">Active</Badge>
                  </div>
                )
              })}
            </div>
          </CardBody>
        </Card>
      )}

      <div className="flex flex-wrap gap-2">
        <Button variant="soft" size="sm" onClick={() => navigate('/explore')}>
          Browse all members <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  )
}
