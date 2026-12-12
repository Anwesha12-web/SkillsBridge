import { Link } from 'react-router-dom'
import { CheckCircle2, Quote } from 'lucide-react'
import Avatar from '../ui/Avatar'

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-screen bg-white">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-navy-900 p-10 lg:flex xl:p-14">
        <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

        <Link to="/" className="relative flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
              <path
                d="M4 15c3-6 6-9 8-9s3 2 3 4-1 3-2 3-2-1-2-2 1-2 3-2 4 2 4 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span className="text-[17px] font-extrabold tracking-tight text-white">
            Skill<span className="text-violet-300">Bridge</span>
          </span>
        </Link>

        <div className="relative max-w-md">
          <h1 className="text-3xl font-extrabold leading-tight text-white xl:text-4xl">
            Learn anything from someone who already does it.
          </h1>
          <p className="mt-4 text-slate-300">
            Trade your skills for the ones you have been meaning to learn — with real people,
            transparent matches and zero course fees.
          </p>
          <ul className="mt-7 space-y-3">
            {[
              'Explainable smart matches',
              'Two-way skill exchanges',
              'Search by category and availability',
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative rounded-2xl bg-white/5 p-5 ring-1 ring-white/10">
          <Quote className="h-5 w-5 text-violet-300" />
          <blockquote className="mt-2 text-sm leading-relaxed text-slate-200">
            I traded three Japanese lessons for a React crash course and shipped my portfolio in a
            month. No course fees, no cold emails.
          </blockquote>
          <figcaption className="mt-4 flex items-center gap-3">
            <Avatar name="Maya Chen" color="rose" size="sm" />
            <div>
              <p className="text-sm font-semibold text-white">Maya Chen</p>
              <p className="text-xs text-slate-400">Product Designer · Singapore</p>
            </div>
          </figcaption>
        </figure>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col justify-center px-5 py-10 sm:px-8 lg:w-1/2 lg:px-12">
        <div className="mx-auto w-full max-w-md">
          <Link to="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white">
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

          <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 text-sm text-slate-500">{subtitle}</p>}

          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-center text-sm text-slate-500">{footer}</div>}
        </div>
      </div>
    </div>
  )
}
