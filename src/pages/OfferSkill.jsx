import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Lightbulb, Megaphone } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import {
  AVAILABILITY_OPTIONS,
  CATEGORIES,
  CATEGORY_MAP,
  FORMATS,
  LEVELS,
  SKILL_SUGGESTIONS,
} from '../lib/demoData'
import Button from '../components/ui/Button'
import { Field, Input, Select, Textarea } from '../components/ui/Field'
import { CategoryBadge } from '../components/ui/Badge'

export default function OfferSkill() {
  const { addOffer } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    skill: '',
    category: 'technology',
    level: 'Intermediate',
    format: '1on1',
    availability: 'Flexible',
    description: '',
  })
  const [error, setError] = useState('')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSkillChange = (e) => {
    const value = e.target.value
    const suggestion = SKILL_SUGGESTIONS.find(
      (s) => s.name.toLowerCase() === value.trim().toLowerCase(),
    )
    setForm((f) => ({ ...f, skill: value, ...(suggestion ? { category: suggestion.category } : {}) }))
  }

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!form.skill.trim()) {
      setError('Enter the skill you would like to teach.')
      return
    }
    if (!form.description.trim()) {
      setError('Add a short description so people know what to expect.')
      return
    }
    addOffer({
      skill: form.skill.trim(),
      category: form.category,
      level: form.level,
      format: form.format,
      availability: form.availability,
      description: form.description.trim(),
    })
    toast(`${form.skill.trim()} is now listed. You are ready to be matched!`, 'success')
    navigate('/profile')
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-violet-600"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700">
          <Megaphone className="h-3.5 w-3.5" /> Teach a skill
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Offer a skill
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Tell us what you can teach. You will appear in matches for people who want it.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={submit} className="card space-y-4 p-5 sm:p-6 lg:col-span-2">
          <Field label="Skill" htmlFor="o-skill" required hint="Start typing — suggestions appear as you go.">
            <Input
              id="o-skill"
              list="skill-suggestions"
              value={form.skill}
              onChange={onSkillChange}
              placeholder="e.g. React, Spanish, Photography"
            />
            <datalist id="skill-suggestions">
              {SKILL_SUGGESTIONS.map((s) => (
                <option key={s.name} value={s.name} />
              ))}
            </datalist>
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Category" htmlFor="o-category">
              <Select id="o-category" value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </Select>
            </Field>
            <Field label="Your level" htmlFor="o-level">
              <Select id="o-level" value={form.level} onChange={set('level')}>
                {LEVELS.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </Select>
            </Field>
            <Field label="Format" htmlFor="o-format">
              <Select id="o-format" value={form.format} onChange={set('format')}>
                {FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>{f.label}</option>
                ))}
              </Select>
            </Field>
            <Field label="Availability" htmlFor="o-avail">
              <Select id="o-avail" value={form.availability} onChange={set('availability')}>
                {AVAILABILITY_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </Select>
            </Field>
          </div>

          <Field
            label="Description"
            htmlFor="o-description"
            required
            hint="What will a session look like? What should they bring?"
          >
            <Textarea
              id="o-description"
              value={form.description}
              onChange={set('description')}
              placeholder="e.g. We will build a small component library together, then review your code with performance tips."
            />
          </Field>

          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit">
              <CheckCircle2 className="h-4 w-4" /> Publish skill
            </Button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Live preview</p>
            <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-ink">{form.skill || 'Your skill'}</h3>
                <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[11px] font-bold text-violet-700">
                  {form.level}
                </span>
              </div>
              <div className="mt-2">
                <CategoryBadge category={form.category} />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {form.description || 'Your description will appear here.'}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {CATEGORY_MAP[form.category]?.label} · {form.availability}
              </p>
            </div>
          </div>

          <div className="card p-5">
            <p className="flex items-center gap-2 text-sm font-bold text-ink">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Tips for a great listing
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Be specific: “React hooks &amp; performance” beats “coding”.</li>
              <li>Set a realistic level — it powers honest matching.</li>
              <li>Say what a first session covers so people can commit.</li>
              <li>Offer something in return on the Learn page for better swaps.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
