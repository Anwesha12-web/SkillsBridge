import { CATEGORY_MAP } from '../../lib/demoData'

const catStyles = {
  technology: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  design: 'bg-violet-50 text-violet-700 ring-violet-200',
  business: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  data: 'bg-cyan-50 text-cyan-700 ring-cyan-200',
  marketing: 'bg-rose-50 text-rose-700 ring-rose-200',
  languages: 'bg-amber-50 text-amber-700 ring-amber-200',
  creative: 'bg-pink-50 text-pink-700 ring-pink-200',
  wellness: 'bg-teal-50 text-teal-700 ring-teal-200',
}

export function Badge({ children, className = '', tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
    violet: 'bg-violet-50 text-violet-700 ring-violet-200',
    green: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    amber: 'bg-amber-50 text-amber-700 ring-amber-200',
    rose: 'bg-rose-50 text-rose-700 ring-rose-200',
    sky: 'bg-sky-50 text-sky-700 ring-sky-200',
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
        tones[tone] || tones.slate
      } ${className}`}
    >
      {children}
    </span>
  )
}

export function CategoryBadge({ category, className = '' }) {
  const cat = CATEGORY_MAP[category]
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${
        catStyles[category] || catStyles.technology
      } ${className}`}
    >
      {cat?.label || 'General'}
    </span>
  )
}

const statusStyles = {
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  accepted: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  declined: 'bg-rose-50 text-rose-700 ring-rose-200',
  cancelled: 'bg-slate-100 text-slate-600 ring-slate-200',
  completed: 'bg-sky-50 text-sky-700 ring-sky-200',
}

export function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ring-1 ring-inset ${
        statusStyles[status] || statusStyles.pending
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  )
}
