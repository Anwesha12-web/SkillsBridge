# SkillBridge

A peer-to-peer **skill exchange** web app: list the skills you can teach, add the skills you
want to learn, and get matched with people who want to trade knowledge with you.

Built with **React + Vite + Tailwind CSS**, with optional **Supabase** authentication and
database integration. Runs a complete, fully functional demo out of the box with no credentials.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:5173.

```bash
npm run build     # production build
npm run preview   # preview the build
```

### Demo accounts

Password for every demo account: **`demo1234`**

| Email | Person |
|---|---|
| `alex@skillbridge.dev` | Alex Rivera — frontend engineer learning Japanese |
| `maya@skillbridge.dev` | Maya Chen — designer & Japanese tutor |
| `daniel@skillbridge.dev` | Daniel Okafor — data scientist |
| `sofia@skillbridge.dev` | Sofia Almeida — growth marketer |
| `ravi@skillbridge.dev` | Ravi Mehta — backend engineer & guitar teacher |

The login page also has one-click sign-in buttons. You can register a brand-new account too.

---

## Production mode (Supabase)

Demo mode and production mode are deliberately separated:

| | Demo mode | Production mode |
|---|---|---|
| Trigger | no `.env` values | `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` set |
| Auth | local accounts in `localStorage` | Supabase Auth (`signUp` / `signInWithPassword`) |
| Data | seeded sample users, local persistence | `profiles` + `exchange_requests` tables (with local fallback) |
| Indicator | amber **Demo** badge in the app | green **Production** badge |

To enable production mode:

```bash
cp .env.example .env
# then fill in:
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Restart the dev server after changing `.env`.

### Database schema

Run this in the Supabase SQL editor. RLS is enabled so members can read the directory, but
only edit their own profile.

```sql
create extension if not exists "pgcrypto";

create table if not exists profiles (
  id            text primary key,
  auth_id       uuid references auth.users(id) on delete cascade,
  email         text unique not null,
  name          text not null,
  headline      text,
  bio           text,
  location      text,
  timezone      text,
  availability  text default 'Flexible',
  languages     text[] default '{}',
  avatar_color  text default 'violet',
  offers        jsonb default '[]',
  wants         jsonb default '[]',
  rating        numeric default 0,
  exchanges     int default 0,
  joined_at     date default current_date,
  verified      boolean default false,
  created_at    timestamptz default now(),
  updated_at    timestamptz default now()
);

create table if not exists exchange_requests (
  id          text primary key,
  from_id     text not null,
  to_id       text not null,
  skill       text not null,
  offer_skill text,
  message     text,
  status      text default 'pending'
              check (status in ('pending','accepted','declined','completed','cancelled')),
  created_at  timestamptz default now()
);

alter table profiles enable row level security;
alter table exchange_requests enable row level security;

create policy "profiles are readable by signed-in members"
  on profiles for select to authenticated using (true);

create policy "members insert their own profile"
  on profiles for insert to authenticated with check (auth.uid() = auth_id);

create policy "members update their own profile"
  on profiles for update to authenticated using (auth.uid() = auth_id);

create policy "requests readable by participants"
  on exchange_requests for select to authenticated
  using (
    from_id in (select id from profiles where auth_id = auth.uid())
    or to_id in (select id from profiles where auth_id = auth.uid())
  );

create policy "members create requests"
  on exchange_requests for insert to authenticated with check (true);

create policy "participants update requests"
  on exchange_requests for update to authenticated using (true);
```

If the tables are missing or a query fails, the app logs nothing to the user and silently keeps
the local store — the demo never breaks. See `src/lib/supabaseData.js`.

> Note: email confirmation may be enabled in your Supabase project. If so, the registration
> flow tells the user to confirm their inbox before signing in.

---

## Features

- **Landing page** — hero, live match preview, how-it-works, features, categories, testimonials, CTA.
- **Auth** — login, register with validation, demo one-click sign-in, session persistence, protected routes.
- **Dashboard** — skill/goal/match/request stats, top matches, profile strength, recent and active exchanges.
- **Profile management** — edit name, headline, bio, location, timezone, availability, languages,
  avatar colour; add/remove offered and wanted skills.
- **Offer a skill** — category, level, format, availability, description, live preview, suggestions.
- **Request a skill (learning goal)** — priority, preferred format, notes, live preview.
- **Smart matching** — deterministic weighted score (skill overlap, reciprocity, category affinity,
  rating, availability) with visible reasons on every card.
- **Exchange requests** — send with a proposed swap, accept / decline / complete / withdraw,
  incoming and outgoing tabs with counts.
- **Explore & search** — full-text search across people, skills and locations; category chips;
  level / format / availability filters; sort by match, rating, exchanges or name.
- **Responsive** — sidebar drawer on mobile, stacked cards, mobile-first forms.
- **UX** — toasts, loading and empty states, modals, keyboard-dismissable dialogs, focus styles.

---

## Project structure

```
src/
├─ components/
│  ├─ ui/            Button, Field, Card, Badge, Avatar, Modal, State
│  ├─ layout/        AppShell, AuthShell, Footer, ProtectedRoute
│  ├─ UserCard.jsx   reusable member card with match ring + request modal
│  ├─ RequestModal.jsx
│  └─ MatchRing.jsx
├─ context/
│  ├─ AppContext.jsx auth + users + requests store (local & Supabase sync)
│  └─ ToastContext.jsx
├─ lib/
│  ├─ demoData.js    seeded users, skills, requests
│  ├─ match.js       matching engine
│  ├─ supabase.js    client + mode detection
│  └─ supabaseData.js production data access (defensive)
└─ pages/            Landing, Login, Register, Dashboard, Explore, Matches,
                     Requests, Profile, PeopleProfile, OfferSkill, LearnSkill, NotFound
```

## Matching algorithm

For each candidate the score is computed from five weighted parts:

| Part | Weight | Meaning |
|---|---|---|
| Skill overlap | 52% | share of *your* learning goals that they teach |
| Reciprocity | 24% | skills they want that you offer (capped at 2) |
| Category affinity | 10% | overlap between your goal categories and their offer categories |
| Rating | 8% | their average rating |
| Availability | 6% | flexible availability scores higher |

Scores are clamped to 0–99 and paired with human-readable reasons. The component weights are
intentionally visible on the Smart matches page so the ranking is explainable.

## Verification

A headless end-to-end smoke test exists in `scripts/e2e-check.mjs` (used during development with
`puppeteer-core` + local Chrome). It signs in, searches, accepts a request, publishes a skill,
saves a profile, adds a goal, sends an exchange and checks mobile layout. Screenshots are written
to `screens/`.
