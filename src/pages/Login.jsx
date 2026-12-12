import { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, KeyRound, Mail, Sparkles } from 'lucide-react'
import AuthShell from '../components/layout/AuthShell'
import Button from '../components/ui/Button'
import { Field, Input } from '../components/ui/Field'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'

const demoAccounts = [
  { email: 'alex@skillbridge.dev', name: 'Alex Rivera', color: 'violet', desc: 'Frontend engineer' },
  { email: 'maya@skillbridge.dev', name: 'Maya Chen', color: 'rose', desc: 'Designer & Japanese tutor' },
  { email: 'daniel@skillbridge.dev', name: 'Daniel Okafor', color: 'emerald', desc: 'Data scientist' },
]

export default function Login() {
  const { currentUser, login, isSupabaseConfigured, authMode } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const from = location.state?.from || '/dashboard'

  useEffect(() => {
    if (params.get('demo') === '1') {
      setEmail('alex@skillbridge.dev')
      setPassword('demo1234')
    }
  }, [params])

  if (currentUser) return <Navigate to={from} replace />

  const doLogin = async (e, creds) => {
    e?.preventDefault()
    setError('')
    const em = creds?.email ?? email
    const pw = creds?.password ?? password
    if (!em || !pw) {
      setError('Please fill in both fields.')
      return
    }
    setLoading(true)
    const res = await login(em, pw)
    setLoading(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    toast(`Welcome back!`, 'success')
    navigate(from, { replace: true })
  }

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to pick up your exchanges, matches and requests."
      footer={
        <>
          New to SkillBridge?{' '}
          <Link to="/register" className="font-semibold text-violet-600 hover:text-violet-700">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={doLogin} className="space-y-4">
        <Field label="Email" htmlFor="email" required>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              className="pl-9"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </Field>

        <Field label="Password" htmlFor="password" required>
          <div className="relative">
            <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              className="pl-9 pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-600"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </Field>

        {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

        <Button type="submit" loading={loading} className="w-full">
          Sign in <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      {!isSupabaseConfigured && (
        <div className="mt-6 rounded-2xl border border-violet-200 bg-violet-50/70 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-violet-800">
            <Sparkles className="h-4 w-4" /> Demo mode — one-click sign in
          </div>
          <p className="mt-1 text-xs text-violet-700/80">
            Supabase is not configured, so the app runs on local sample data. Password for every
            demo account: <span className="font-semibold">demo1234</span>
          </p>
          <div className="mt-3 space-y-2">
            {demoAccounts.map((a) => (
              <button
                key={a.email}
                onClick={() => {
                  setEmail(a.email)
                  setPassword('demo1234')
                  doLogin(null, { email: a.email, password: 'demo1234' })
                }}
                className="flex w-full items-center justify-between rounded-xl border border-violet-200 bg-white px-3 py-2 text-left transition hover:border-violet-400 hover:shadow-soft"
              >
                <span>
                  <span className="block text-sm font-semibold text-ink">{a.name}</span>
                  <span className="block text-[11px] text-slate-500">{a.desc}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-violet-500" />
              </button>
            ))}
          </div>
        </div>
      )}

      {authMode === 'supabase' && (
        <p className="mt-6 rounded-xl bg-emerald-50 px-3 py-2 text-xs text-emerald-800">
          Connected to Supabase — sign in with the credentials from your project.
        </p>
      )}
    </AuthShell>
  )
}
