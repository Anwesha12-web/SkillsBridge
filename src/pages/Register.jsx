import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, KeyRound, Mail, User } from 'lucide-react'
import AuthShell from '../components/layout/AuthShell'
import Button from '../components/ui/Button'
import { Checkbox, Field, Input } from '../components/ui/Field'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'

export default function Register() {
  const { currentUser, register, isSupabaseConfigured } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [terms, setTerms] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (currentUser) return <Navigate to="/dashboard" replace />

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    if (!terms) {
      setError('Please accept the community guidelines to continue.')
      return
    }
    setLoading(true)
    const res = await register({ name: form.name, email: form.email, password: form.password })
    setLoading(false)
    if (!res.ok) {
      setError(res.error)
      return
    }
    toast('Account created. Add a skill to start matching!', 'success')
    navigate('/dashboard', { replace: true })
  }

  return (
    <AuthShell
      title="Create your account"
      subtitle="List what you can teach and what you want to learn. It takes two minutes."
      footer={
        <>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-violet-600 hover:text-violet-700">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <Field label="Full name" htmlFor="name" required>
          <div className="relative">
            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="name"
              placeholder="Alex Rivera"
              className="pl-9"
              value={form.name}
              onChange={set('name')}
              autoComplete="name"
            />
          </div>
        </Field>

        <Field label="Email" htmlFor="reg-email" required>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="reg-email"
              type="email"
              placeholder="you@email.com"
              className="pl-9"
              value={form.email}
              onChange={set('email')}
              autoComplete="email"
            />
          </div>
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Password" htmlFor="reg-password" required hint="At least 6 characters">
            <div className="relative">
              <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="pl-9 pr-10"
                value={form.password}
                onChange={set('password')}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </Field>

          <Field label="Confirm password" htmlFor="reg-confirm" required>
            <Input
              id="reg-confirm"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.confirm}
              onChange={set('confirm')}
              autoComplete="new-password"
            />
          </Field>
        </div>

        <Checkbox
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          label={
            <span>
              I agree to the community guidelines and understand my profile is visible to other
              members.
            </span>
          }
        />

        {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

        <Button type="submit" loading={loading} className="w-full">
          Create account <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <div className="mt-6 rounded-xl bg-slate-50 p-3 text-xs text-slate-500">
        {isSupabaseConfigured
          ? 'Accounts are created in your Supabase project. You may need to confirm your email before signing in.'
          : 'Demo mode is active: your account is stored locally in this browser. Add Supabase keys in .env to use real authentication.'}
      </div>
    </AuthShell>
  )
}
