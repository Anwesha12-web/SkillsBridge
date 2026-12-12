import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Compass,
  GraduationCap,
  Handshake,
  Languages,
  LineChart,
  Menu,
  Search,
  Shield,
  Sparkles,
  Star,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES, demoStats, testimonials } from '../lib/demoData'
import Footer from '../components/layout/Footer'
import Avatar from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { useApp } from '../context/AppContext'

function PublicNav() {
  const [open, setOpen] = useState(false)
  const { currentUser } = useApp()

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/80 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between">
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

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#how" className="text-sm font-medium text-slate-600 hover:text-violet-600">
            How it works
          </a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-violet-600">
            Features
          </a>
          <a href="#stories" className="text-sm font-medium text-slate-600 hover:text-violet-600">
            Stories
          </a>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {currentUser ? (
            <Button to="/dashboard" size="sm">
              Go to dashboard <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <>
              <Button to="/login" variant="ghost" size="sm">
                Sign in
              </Button>
              <Button to="/register" size="sm">
                Get started
              </Button>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1">
            <a href="#how" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              How it works
            </a>
            <a href="#features" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Features
            </a>
            <a href="#stories" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
              Stories
            </a>
            <div className="mt-2 flex gap-2">
              <Button to="/login" variant="secondary" size="sm" className="flex-1">
                Sign in
              </Button>
              <Button to="/register" size="sm" className="flex-1">
                Get started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

const features = [
  {
    icon: Sparkles,
    title: 'Smart matching',
    text: 'A transparent score ranks people by what they teach, what you want, and whether they want something you can offer.',
    tone: 'bg-violet-50 text-violet-600',
  },
  {
    icon: Handshake,
    title: 'Two-way exchanges',
    text: 'Propose a swap, agree on a format, and track every request from pending to completed.',
    tone: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Search,
    title: 'Search & filters',
    text: 'Filter by skill category, level, availability and format to find exactly the right teacher.',
    tone: 'bg-sky-50 text-sky-600',
  },
  {
    icon: BadgeCheck,
    title: 'Verified profiles',
    text: 'Ratings, exchange history and verification badges help you trust who you learn from.',
    tone: 'bg-amber-50 text-amber-600',
  },
  {
    icon: LineChart,
    title: 'Skill portfolio',
    text: 'Track what you can teach and what you want to learn in one living profile.',
    tone: 'bg-rose-50 text-rose-600',
  },
  {
    icon: Shield,
    title: 'Private by default',
    text: 'You decide what is listed. Contact details stay hidden until you accept an exchange.',
    tone: 'bg-indigo-50 text-indigo-600',
  },
]

export default function Landing() {
  const navigate = useNavigate()
  const { currentUser } = useApp()

  const startDemo = () => navigate(currentUser ? '/dashboard' : '/login?demo=1')

  return (
    <div className="min-h-screen bg-white">
      <PublicNav />

      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-glow">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-80 w-80 rounded-full bg-indigo-300/25 blur-3xl" />

        <div className="container-page relative grid items-center gap-14 py-16 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-up">
            <Badge tone="violet" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" /> Peer-to-peer skill exchange
            </Badge>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Trade what you know for what you want to{' '}
              <span className="gradient-text">learn.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              SkillBridge connects people who can teach with people who want to learn — no course
              fees, no cold outreach. List a skill, get matched, swap knowledge.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" to="/register">
                Join free <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="secondary" onClick={startDemo}>
                <Compass className="h-4 w-4" /> Try the live demo
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {['u-maya', 'u-daniel', 'u-sofia', 'u-ravi', 'u-priya'].map((id, i) => (
                  <span key={id} className="rounded-full ring-2 ring-white">
                    <Avatar
                      name={['Maya Chen', 'Daniel Okafor', 'Sofia Almeida', 'Ravi Mehta', 'Priya Raman'][i]}
                      color={['rose', 'emerald', 'amber', 'cyan', 'violet'][i]}
                      size="xs"
                    />
                  </span>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                  <span className="ml-1 text-xs font-semibold text-slate-600">4.9/5</span>
                </div>
                <p className="text-xs text-slate-500">From {demoStats.members.toLocaleString()} members</p>
              </div>
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="relative mx-auto max-w-md">
              <div className="absolute inset-0 -rotate-3 rounded-3xl bg-gradient-to-br from-violet-600 to-indigo-700 opacity-90" />
              <div className="relative rotate-0 rounded-3xl border border-white/60 bg-white p-5 shadow-lift">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-ink">Your smart matches</p>
                  <Badge tone="green">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live
                  </Badge>
                </div>

                {[
                  { name: 'Maya Chen', skill: 'Japanese', score: '94%', color: 'rose', note: 'Wants React · barter match' },
                  { name: 'Amara Nwosu', skill: 'Public speaking', score: '81%', color: 'indigo', note: 'Teaches what you want' },
                  { name: 'Lucas Meyer', skill: 'Photography', score: '67%', color: 'teal', note: 'Flexible availability' },
                ].map((m) => (
                  <div
                    key={m.name}
                    className="mt-3 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                  >
                    <Avatar name={m.name} color={m.color} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink">{m.name}</p>
                      <p className="truncate text-[11px] text-slate-500">{m.note}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-extrabold text-violet-600">{m.score}</p>
                      <p className="text-[10px] font-medium text-slate-400">match</p>
                    </div>
                  </div>
                ))}

                <button
                  onClick={startDemo}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                  See all matches <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <div className="absolute -bottom-14 -left-10 hidden animate-float rounded-2xl border border-slate-100 bg-white p-3 shadow-lift sm:block">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-ink">Exchange accepted</p>
                    <p className="text-[10px] text-slate-500">React ⇄ Japanese</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* stats band */}
        <div className="container-page pb-16">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-slate-200 md:grid-cols-4">
            {[
              { k: demoStats.members, l: 'Members', fmt: (n) => `${(n / 1000).toFixed(1)}k` },
              { k: demoStats.skillsTraded, l: 'Skills traded', fmt: (n) => `${(n / 1000).toFixed(1)}k` },
              { k: demoStats.matchesMade, l: 'Matches made', fmt: (n) => `${(n / 1000).toFixed(1)}k` },
              { k: demoStats.countries, l: 'Countries', fmt: (n) => `${n}+` },
            ].map((s) => (
              <div key={s.l} className="bg-white px-6 py-5 text-center">
                <p className="text-2xl font-extrabold text-ink sm:text-3xl">{s.fmt(s.k)}</p>
                <p className="mt-1 text-xs font-medium text-slate-500">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-white py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="violet" className="mb-4">How it works</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Three steps to your next skill
            </h2>
            <p className="mt-3 text-slate-600">
              No subscriptions. No gatekeeping. Just people trading knowledge.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                step: '01',
                title: 'Build your skill profile',
                text: 'List the skills you can teach with a level, and the skills you want to learn.',
              },
              {
                icon: Sparkles,
                step: '02',
                title: 'Get matched instantly',
                text: 'Our matcher ranks people by skill fit, mutual benefit and availability — with reasons.',
              },
              {
                icon: Handshake,
                step: '03',
                title: 'Swap and grow',
                text: 'Send an exchange request, agree on a format, and start learning from each other.',
              },
            ].map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
                <span className="absolute right-5 top-4 text-4xl font-extrabold text-slate-100">
                  {s.step}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
                  <s.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-canvas py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <Badge tone="violet" className="mb-4">Platform</Badge>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Everything a skill swap needs
              </h2>
              <p className="mt-3 text-slate-600">
                Profiles, matching, requests and search — designed to feel effortless.
              </p>
            </div>
            <Button variant="secondary" to="/explore">
              Explore talent <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card p-6 transition hover:-translate-y-0.5 hover:shadow-lift">
                <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${f.tone}`}>
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Match showcase */}
      <section className="bg-white py-20">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge tone="violet" className="mb-4">Explainable matching</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Know exactly <span className="gradient-text">why</span> someone is a good fit
            </h2>
            <p className="mt-3 text-slate-600">
              Every match comes with a transparent score and the reasons behind it — skills they
              teach, skills they want from you, shared interests and availability.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                'Skill overlap between what they teach and you want',
                'Reciprocal swaps — they want something you offer',
                'Availability and format compatibility',
                'Verified history and ratings',
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                  {t}
                </li>
              ))}
            </ul>
            <Button className="mt-7" onClick={() => navigate(currentUser ? '/matches' : '/login?demo=1')}>
              See your matches <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-3xl bg-navy-900 p-6 shadow-lift sm:p-8">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Top match for you</p>
              <Badge tone="violet">94% fit</Badge>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <Avatar name="Maya Chen" color="rose" size="md" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-white">Maya Chen</p>
                <p className="truncate text-xs text-slate-300">Product designer · Japanese tutor</p>
              </div>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                94%
              </span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                { label: 'Teaches Japanese — you want it', w: '100%' },
                { label: 'Wants React — you teach it', w: '86%' },
                { label: 'Shared interest: design', w: '72%' },
                { label: 'Availability overlap', w: '64%' },
              ].map((b) => (
                <div key={b.label}>
                  <div className="flex items-center justify-between text-[11px] text-slate-300">
                    <span>{b.label}</span>
                    <span className="font-semibold text-white">{b.w}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-400 to-indigo-400"
                      style={{ width: b.w }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-canvas py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="violet" className="mb-4">Explore</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Something for every curiosity
            </h2>
            <p className="mt-3 text-slate-600">Browse talent across eight skill families.</p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/explore?category=${c.id}`)}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lift"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition group-hover:bg-violet-600 group-hover:text-white">
                  <Languages className="h-4 w-4" />
                </span>
                <span className="text-sm font-semibold text-ink">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="stories" className="bg-white py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <Badge tone="violet" className="mb-4">Stories</Badge>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              People are already swapping skills
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card flex h-full flex-col p-6">
                <div className="flex gap-0.5 text-amber-400">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <Avatar name={t.name} color={t.color} size="sm" />
                  <div>
                    <p className="text-sm font-bold text-ink">{t.name}</p>
                    <p className="text-xs text-slate-500">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="relative mx-auto max-w-2xl">
              <GraduationCap className="mx-auto h-10 w-10 text-violet-300" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Your next skill is one exchange away
              </h2>
              <p className="mt-3 text-slate-300">
                Join a community that trades knowledge instead of buying courses. Free to join,
                forever.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button size="lg" to="/register">
                  Create your profile <ArrowRight className="h-4 w-4" />
                </Button>
                <Button size="lg" variant="outlineLight" to="/login?demo=1">
                  Explore the demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
