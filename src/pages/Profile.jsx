import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Check,
  GraduationCap,
  LogOut,
  Megaphone,
  Plus,
  Save,
  Trash2,
  TriangleAlert,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { AVAILABILITY_OPTIONS, CATEGORY_MAP } from '../lib/demoData'
import Avatar from '../components/ui/Avatar'
import Button from '../components/ui/Button'
import { Field, Input, Select, Textarea } from '../components/ui/Field'
import { Badge } from '../components/ui/Badge'

const colors = ['violet', 'indigo', 'rose', 'emerald', 'amber', 'cyan', 'pink', 'teal']

export default function Profile() {
  const { currentUser, updateProfile, removeOffer, removeWant, logout } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()

  const initial = useMemo(
    () => ({
      name: currentUser.name,
      headline: currentUser.headline || '',
      bio: currentUser.bio || '',
      location: currentUser.location || '',
      timezone: currentUser.timezone || '',
      availability: currentUser.availability || 'Flexible',
      languages: (currentUser.languages || []).join(', '),
      avatarColor: currentUser.avatarColor || 'violet',
    }),
    [currentUser],
  )

  const [form, setForm] = useState(initial)
  const [error, setError] = useState('')

  const dirty = JSON.stringify(form) !== JSON.stringify(initial)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const save = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name.trim()) {
      setError('Name cannot be empty.')
      return
    }
    updateProfile({
      name: form.name.trim(),
      headline: form.headline.trim(),
      bio: form.bio.trim(),
      location: form.location.trim(),
      timezone: form.timezone.trim(),
      availability: form.availability,
      avatarColor: form.avatarColor,
      languages: form.languages
        .split(',')
        .map((l) => l.trim())
        .filter(Boolean),
    })
    toast('Profile saved.', 'success')
  }

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">My profile</h1>
          <p className="mt-1 text-sm text-slate-500">
            This is what other members see when they consider an exchange.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
          <Button size="sm" onClick={save} disabled={!dirty}>
            <Save className="h-4 w-4" /> Save changes
          </Button>
        </div>
      </div>

      {/* preview */}
      <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <Avatar name={form.name || currentUser.name} color={form.avatarColor} size="xl" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-xl font-extrabold text-ink">{form.name || 'Your name'}</h2>
            {currentUser.verified && <Badge tone="violet">Verified</Badge>}
          </div>
          <p className="truncate text-sm text-slate-500">{form.headline || 'Add a headline'}</p>
          <div className="mt-2 flex flex-wrap gap-2 text-xs text-slate-500">
            <span>{form.location || 'Add a location'}</span>
            <span>·</span>
            <span>{form.availability}</span>
            <span>·</span>
            <span>
              {currentUser.rating > 0 ? `${currentUser.rating.toFixed(1)}★` : 'New member'}
            </span>
          </div>
        </div>
        <Button variant="secondary" size="sm" to="/explore">
          Browse directory
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* details form */}
        <form onSubmit={save} className="space-y-5 lg:col-span-2">
          <div className="card p-5 sm:p-6">
            <h3 className="text-base font-bold text-ink">Basic details</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" htmlFor="p-name" required>
                <Input id="p-name" value={form.name} onChange={set('name')} />
              </Field>
              <Field label="Location" htmlFor="p-location">
                <Input id="p-location" value={form.location} onChange={set('location')} placeholder="City, Country" />
              </Field>
              <Field label="Headline" htmlFor="p-headline" className="sm:col-span-2">
                <Input
                  id="p-headline"
                  value={form.headline}
                  onChange={set('headline')}
                  placeholder="e.g. Frontend engineer trading code for languages"
                />
              </Field>
              <Field label="Bio" htmlFor="p-bio" className="sm:col-span-2">
                <Textarea
                  id="p-bio"
                  value={form.bio}
                  onChange={set('bio')}
                  placeholder="What do you teach, what are you learning, and how do you like to work?"
                />
              </Field>
              <Field label="Timezone" htmlFor="p-timezone">
                <Input id="p-timezone" value={form.timezone} onChange={set('timezone')} placeholder="GMT+5:30" />
              </Field>
              <Field label="Availability" htmlFor="p-availability">
                <Select id="p-availability" value={form.availability} onChange={set('availability')}>
                  {AVAILABILITY_OPTIONS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </Select>
              </Field>
              <Field
                label="Languages"
                htmlFor="p-languages"
                hint="Separate with commas"
                className="sm:col-span-2"
              >
                <Input
                  id="p-languages"
                  value={form.languages}
                  onChange={set('languages')}
                  placeholder="English, Hindi, Spanish"
                />
              </Field>
            </div>

            <div className="mt-5">
              <p className="label-base">Profile colour</p>
              <div className="flex flex-wrap gap-2">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, avatarColor: c }))}
                    className={`relative rounded-full ring-offset-2 transition ${
                      form.avatarColor === c ? 'ring-2 ring-violet-500' : 'hover:ring-2 hover:ring-slate-200'
                    }`}
                    aria-label={`Use ${c} avatar colour`}
                    aria-pressed={form.avatarColor === c}
                  >
                    <Avatar name={form.name || 'A B'} color={c} size="sm" />
                    {form.avatarColor === c && (
                      <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-violet-600 text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <p className="mt-4 flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">
                <TriangleAlert className="h-4 w-4" /> {error}
              </p>
            )}

            <div className="mt-5 flex items-center justify-end gap-2">
              {dirty && <span className="mr-auto text-xs text-amber-600">Unsaved changes</span>}
              <Button type="submit" disabled={!dirty}>
                <Save className="h-4 w-4" /> Save changes
              </Button>
            </div>
          </div>
        </form>

        {/* skills */}
        <div className="space-y-6">
          <div className="card p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <Megaphone className="h-4 w-4 text-violet-600" /> Skills I teach
              </h3>
              <Button variant="soft" size="sm" to="/offer">
                <Plus className="h-3.5 w-3.5" /> Add
              </Button>
            </div>
            <div className="mt-3 space-y-2">
              {(currentUser.offers || []).map((o) => (
                <div key={o.id} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{o.skill}</p>
                    <p className="text-[11px] text-slate-500">
                      {o.level} · {CATEGORY_MAP[o.category]?.label || 'General'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      removeOffer(o.id)
                      toast(`Removed ${o.skill} from your offers.`, 'info')
                    }}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    aria-label={`Remove ${o.skill}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {!(currentUser.offers || []).length && (
                <p className="py-2 text-sm text-slate-500">
                  You have not listed any skills yet. Add one to start matching.
                </p>
              )}
            </div>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
                <GraduationCap className="h-4 w-4 text-indigo-600" /> Skills I want
              </h3>
              <Button variant="soft" size="sm" to="/learn">
                <Plus className="h-3.5 w-3.5" /> Add
              </Button>
            </div>
            <div className="mt-3 space-y-2">
              {(currentUser.wants || []).map((w) => (
                <div key={w.id} className="flex items-center gap-2 rounded-xl border border-slate-100 p-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink">{w.skill}</p>
                    <p className="text-[11px] text-slate-500">
                      {w.priority} priority · {CATEGORY_MAP[w.category]?.label || 'General'}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      removeWant(w.id)
                      toast(`Removed ${w.skill} from your goals.`, 'info')
                    }}
                    className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600"
                    aria-label={`Remove ${w.skill}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {!(currentUser.wants || []).length && (
                <p className="py-2 text-sm text-slate-500">
                  Add a learning goal and we will find people who teach it.
                </p>
              )}
            </div>
          </div>

          <div className="card bg-navy-900 p-5 text-white">
            <h3 className="text-sm font-bold">Privacy</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Your email is never shown publicly. Other members see your name, skills and
              availability only. Contact details are shared after you accept an exchange.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
