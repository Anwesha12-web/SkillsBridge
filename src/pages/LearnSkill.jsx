import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft, GraduationCap, Sparkles, Target } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { CATEGORIES, CATEGORY_MAP, FORMATS, SKILL_SUGGESTIONS } from '../lib/demoData'
import Button from '../components/ui/Button'
import { Field, Input, Select, Textarea } from '../components/ui/Field'
import { CategoryBadge } from '../components/ui/Badge'

export default function LearnSkill() {
  const { addWant } = useApp()
  const { toast } = useToast()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    skill: '',
    category: 'languages',
    priority: 'Medium',
    format: '1on1',
    note: '',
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
      setError('Tell us which skill you want to learn.')
      return
    }
    addWant({
      skill: form.skill.trim(),
      category: form.category,
      priority: form.priority,
      format: form.format,
      note: form.note.trim(),
    })
    toast(`Goal added: ${form.skill.trim()}. We will surface people who teach it.`, 'success')
    navigate('/matches')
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
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
          <GraduationCap className="h-3.5 w-3.5" /> Learn a skill
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Add a learning goal
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Tell us what you want to learn. Matching improves instantly.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={submit} className="card space-y-4 p-5 sm:p-6 lg:col-span-2">
          <Field label="Skill you want to learn" htmlFor="l-skill" required>
            <Input
              id="l-skill"
              list="learn-suggestions"
              value={form.skill}
              onChange={onSkillChange}
              placeholder="e.g. Japanese, Machine Learning, Guitar"
            />
            <datalist id="learn-suggestions">
              {SKILL_SUGGESTIONS.map((s) => (
                <option key={s.name} value={s.name} />
              ))}
            </datalist>
          </Field>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Category" htmlFor="l-category">
              <Select id="l-category" value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </Select>
            </Field>
            <Field label="Priority" htmlFor="l-priority">
              <Select id="l-priority" value={form.priority} onChange={set('priority')}>
                {['High', 'Medium', 'Low'].map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </Select>
            </Field>
            <Field label="Preferred format" htmlFor="l-format">
              <Select id="l-format" value={form.format} onChange={set('format')}>
                {FORMATS.map((f) => (
                  <option key={f.id} value={f.id}>{f.label}</option>
                ))}
              </Select>
            </Field>
          </div>

          <Field
            label="Anything specific?"
            htmlFor="l-note"
            hint="Optional — your goal, deadline, or what you already know."
          >
            <Textarea
              id="l-note"
              value={form.note}
              onChange={set('note')}
              placeholder="e.g. I want conversational Japanese for a trip in six months."
            />
          </Field>

          {error && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button type="submit">
              <Target className="h-4 w-4" /> Add goal &amp; see matches
            </Button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Your goal</p>
            <div className="mt-3 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-ink">{form.skill || 'Skill name'}</h3>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                  {form.priority}
                </span>
              </div>
              <div className="mt-2">
                <CategoryBadge category={form.category} />
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {form.note || 'Add a note to help your future teacher prepare.'}
              </p>
              <p className="mt-3 text-xs text-slate-500">
                {CATEGORY_MAP[form.category]?.label} ·{' '}
                {FORMATS.find((f) => f.id === form.format)?.label}
              </p>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-violet-600 to-indigo-700 p-5 text-white">
            <p className="flex items-center gap-2 text-sm font-bold">
              <Sparkles className="h-4 w-4" /> Did you know?
            </p>
            <p className="mt-2 text-sm leading-relaxed text-violet-100">
              Goals paired with a skill you can teach produce mutual swaps — the matches most likely
              to be accepted. Add an offering to double your chances.
            </p>
            <Button
              variant="outlineLight"
              size="sm"
              className="mt-4"
              onClick={() => navigate('/offer')}
            >
              Offer a skill too
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
