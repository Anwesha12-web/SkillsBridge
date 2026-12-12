import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Compass,
  GraduationCap,
  Inbox,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Sparkles,
  User,
  X,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import Avatar from '../ui/Avatar'
import { Badge } from '../ui/Badge'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore talent', icon: Compass },
  { to: '/matches', label: 'Smart matches', icon: Sparkles },
  { to: '/requests', label: 'Requests', icon: Inbox },
  { to: '/profile', label: 'My profile', icon: User },
]

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M4 15c3-6 6-9 8-9s3 2 3 4-1 3-2 3-2-1-2-2 1-2 3-2 4 2 4 5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="text-[17px] font-extrabold tracking-tight text-ink">
        Skill<span className="text-violet-600">Bridge</span>
      </span>
    </Link>
  )
}

function SidebarContent({ onNavigate }) {
  const { currentUser, requests, logout, authMode } = useApp()
  const navigate = useNavigate()
  const pending = requests.filter(
    (r) => r.toId === currentUser?.id && r.status === 'pending',
  ).length

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-5">
        <Brand />
        <button
          onClick={onNavigate}
          className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
        <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Workspace
        </p>
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
            }
          >
            <item.icon className="h-[18px] w-[18px]" />
            <span className="flex-1">{item.label}</span>
            {item.to === '/requests' && pending > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-violet-600 px-1.5 text-[11px] font-bold text-white">
                {pending}
              </span>
            )}
          </NavLink>
        ))}

        <p className="px-3 pb-1 pt-5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Quick actions
        </p>
        <NavLink
          to="/offer"
          onClick={onNavigate}
          className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
        >
          <Megaphone className="h-[18px] w-[18px]" />
          Offer a skill
        </NavLink>
        <NavLink
          to="/learn"
          onClick={onNavigate}
          className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
        >
          <GraduationCap className="h-[18px] w-[18px]" />
          Request a skill
        </NavLink>
      </nav>

      <div className="space-y-3 border-t border-slate-200 p-4">
        {authMode === 'demo' && (
          <div className="rounded-xl bg-amber-50 p-3 text-[11px] leading-relaxed text-amber-800 ring-1 ring-inset ring-amber-200">
            <span className="font-bold">Demo mode.</span> Data is saved in this browser. Add
            Supabase keys to run in production mode.
          </div>
        )}
        <div className="flex items-center gap-3">
          <Avatar name={currentUser?.name} color={currentUser?.avatarColor} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-ink">{currentUser?.name}</p>
            <p className="truncate text-xs text-slate-500">{currentUser?.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AppShell() {
  const [open, setOpen] = useState(false)
  const { authMode } = useApp()

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 bg-white lg:block">
        <SidebarContent />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-navy-950/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 left-0 w-[290px] animate-fade-in bg-white shadow-lift">
            <SidebarContent onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <Brand />
            </div>
            <div className="hidden items-center gap-2 lg:flex">
              <Badge tone="violet">
                <Sparkles className="h-3 w-3" /> Skill exchange network
              </Badge>
              {authMode === 'supabase' ? (
                <Badge tone="green">Production</Badge>
              ) : (
                <Badge tone="amber">Demo</Badge>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/offer"
              className="hidden rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 sm:inline-flex"
            >
              Offer a skill
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
