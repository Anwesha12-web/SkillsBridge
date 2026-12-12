// ─────────────────────────────────────────────────────────────
// Demo dataset used when Supabase credentials are not configured.
// Every record is realistic so the product can be demonstrated fully.
// ─────────────────────────────────────────────────────────────

export const CATEGORIES = [
  { id: 'technology', label: 'Technology', color: 'indigo' },
  { id: 'design', label: 'Design', color: 'violet' },
  { id: 'business', label: 'Business', color: 'emerald' },
  { id: 'data', label: 'Data & AI', color: 'cyan' },
  { id: 'marketing', label: 'Marketing', color: 'rose' },
  { id: 'languages', label: 'Languages', color: 'amber' },
  { id: 'creative', label: 'Creative', color: 'pink' },
  { id: 'wellness', label: 'Wellness', color: 'teal' },
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]))

export const SKILL_SUGGESTIONS = [
  { name: 'React', category: 'technology' },
  { name: 'Python', category: 'technology' },
  { name: 'TypeScript', category: 'technology' },
  { name: 'Node.js', category: 'technology' },
  { name: 'Figma', category: 'design' },
  { name: 'UI/UX Design', category: 'design' },
  { name: 'Design Systems', category: 'design' },
  { name: 'Product Management', category: 'business' },
  { name: 'Public Speaking', category: 'business' },
  { name: 'Excel & Modelling', category: 'business' },
  { name: 'SQL', category: 'data' },
  { name: 'Machine Learning', category: 'data' },
  { name: 'Data Visualisation', category: 'data' },
  { name: 'SEO', category: 'marketing' },
  { name: 'Content Strategy', category: 'marketing' },
  { name: 'Spanish', category: 'languages' },
  { name: 'Japanese', category: 'languages' },
  { name: 'French', category: 'languages' },
  { name: 'Photography', category: 'creative' },
  { name: 'Video Editing', category: 'creative' },
  { name: 'Illustration', category: 'creative' },
  { name: 'Yoga', category: 'wellness' },
  { name: 'Nutrition', category: 'wellness' },
  { name: 'Guitar', category: 'creative' },
]

export const FORMATS = [
  { id: '1on1', label: '1-on-1 sessions' },
  { id: 'group', label: 'Small group' },
  { id: 'async', label: 'Async / written' },
  { id: 'project', label: 'Project-based' },
]

export const AVAILABILITY_OPTIONS = [
  'Weekday evenings',
  'Weekday mornings',
  'Weekends',
  'Flexible',
  'Async only',
]

export const LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert']

const mk = (id, name, opts) => ({
  id,
  name,
  email: `${name.split(' ')[0].toLowerCase()}@skillbridge.dev`,
  password: 'demo1234',
  headline: '',
  bio: '',
  location: '',
  timezone: 'GMT+5:30',
  availability: 'Flexible',
  languages: ['English'],
  avatarColor: 'violet',
  rating: 4.8,
  exchanges: 6,
  joinedAt: '2025-08-14',
  verified: true,
  offers: [],
  wants: [],
  ...opts,
})

export const seedUsers = [
  mk('u-alex', 'Alex Rivera', {
    email: 'alex@skillbridge.dev',
    password: 'demo1234',
    headline: 'Frontend engineer trading code for languages',
    bio: 'I build design systems by day and have been slowly learning Japanese for two years. Happy to trade React and TypeScript coaching for conversation practice.',
    location: 'Bengaluru, India',
    timezone: 'GMT+5:30',
    availability: 'Weekday evenings',
    languages: ['English', 'Hindi'],
    avatarColor: 'violet',
    rating: 4.9,
    exchanges: 12,
    verified: true,
    offers: [
      {
        id: 'o1',
        skill: 'React',
        category: 'technology',
        level: 'Expert',
        description: 'Component architecture, hooks, performance and testing patterns.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
      {
        id: 'o2',
        skill: 'TypeScript',
        category: 'technology',
        level: 'Advanced',
        description: 'Types that actually help — generics, narrowing, safe API layers.',
        format: 'async',
        availability: 'Async only',
      },
      {
        id: 'o3',
        skill: 'UI/UX Design',
        category: 'design',
        level: 'Intermediate',
        description: 'Translating Figma into accessible, responsive interfaces.',
        format: 'project',
        availability: 'Weekends',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Japanese', category: 'languages', priority: 'High', note: 'Conversational practice for N5.' },
      { id: 'w2', skill: 'Public Speaking', category: 'business', priority: 'Medium', note: 'Confidence for conference talks.' },
      { id: 'w3', skill: 'Photography', category: 'creative', priority: 'Low', note: 'Street and portrait basics.' },
    ],
  }),

  mk('u-maya', 'Maya Chen', {
    headline: 'Product designer · Japanese tutor · plant hoarder',
    bio: 'Design lead with 8 years in SaaS. I teach Japanese (JLPT N2) and design critique. Currently learning to code so I can prototype my own ideas.',
    location: 'Singapore',
    timezone: 'GMT+8',
    availability: 'Weekends',
    languages: ['English', 'Japanese', 'Mandarin'],
    avatarColor: 'rose',
    rating: 4.9,
    exchanges: 21,
    offers: [
      {
        id: 'o1',
        skill: 'Japanese',
        category: 'languages',
        level: 'Expert',
        description: 'JLPT N5–N3 prep, conversation and kanji systems that stick.',
        format: '1on1',
        availability: 'Weekends',
      },
      {
        id: 'o2',
        skill: 'UI/UX Design',
        category: 'design',
        level: 'Expert',
        description: 'Portfolio reviews, design critique and research synthesis.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
      {
        id: 'o3',
        skill: 'Figma',
        category: 'design',
        level: 'Expert',
        description: 'Auto-layout, variables, component libraries and prototyping.',
        format: 'group',
        availability: 'Weekends',
      },
    ],
    wants: [
      { id: 'w1', skill: 'React', category: 'technology', priority: 'High', note: 'Want to build interactive prototypes.' },
      { id: 'w2', skill: 'TypeScript', category: 'technology', priority: 'Medium', note: '' },
    ],
  }),

  mk('u-daniel', 'Daniel Okafor', {
    headline: 'Data scientist teaching ML, learning design',
    bio: 'I turn messy data into decisions. Kaggle competitions on weekends. Want to get better at telling visual stories with data.',
    location: 'Lagos, Nigeria',
    timezone: 'GMT+1',
    availability: 'Weekday evenings',
    languages: ['English'],
    avatarColor: 'emerald',
    rating: 4.8,
    exchanges: 9,
    offers: [
      {
        id: 'o1',
        skill: 'Machine Learning',
        category: 'data',
        level: 'Advanced',
        description: 'From linear models to transformers, with practical notebooks.',
        format: 'group',
        availability: 'Weekday evenings',
      },
      {
        id: 'o2',
        skill: 'Python',
        category: 'technology',
        level: 'Expert',
        description: 'Idiomatic Python, pandas, testing and packaging.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
      {
        id: 'o3',
        skill: 'SQL',
        category: 'data',
        level: 'Expert',
        description: 'Window functions, query tuning, warehouse modelling.',
        format: 'async',
        availability: 'Async only',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Data Visualisation', category: 'data', priority: 'High', note: 'Storytelling with charts.' },
      { id: 'w2', skill: 'UI/UX Design', category: 'design', priority: 'Medium', note: '' },
      { id: 'w3', skill: 'Public Speaking', category: 'business', priority: 'Low', note: '' },
    ],
  }),

  mk('u-sofia', 'Sofia Almeida', {
    headline: 'Growth marketer · Spanish native · SEO nerd',
    bio: 'Head of growth at a fintech startup. I help people build content engines and learn Spanish without memorising verb tables.',
    location: 'Lisbon, Portugal',
    timezone: 'GMT+0',
    availability: 'Flexible',
    languages: ['Portuguese', 'Spanish', 'English'],
    avatarColor: 'amber',
    rating: 4.7,
    exchanges: 17,
    offers: [
      {
        id: 'o1',
        skill: 'Spanish',
        category: 'languages',
        level: 'Expert',
        description: 'Conversation-first Spanish for travel and work.',
        format: '1on1',
        availability: 'Flexible',
      },
      {
        id: 'o2',
        skill: 'SEO',
        category: 'marketing',
        level: 'Expert',
        description: 'Technical audits, topical maps and content that ranks.',
        format: 'async',
        availability: 'Async only',
      },
      {
        id: 'o3',
        skill: 'Content Strategy',
        category: 'marketing',
        level: 'Advanced',
        description: 'Editorial calendars, positioning and distribution.',
        format: 'group',
        availability: 'Weekdays',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Photography', category: 'creative', priority: 'High', note: 'Product photography for my shop.' },
      { id: 'w2', skill: 'Video Editing', category: 'creative', priority: 'Medium', note: '' },
    ],
  }),

  mk('u-ravi', 'Ravi Mehta', {
    headline: 'Backend engineer · coffee snob · guitar teacher',
    bio: 'Distributed systems by trade, music by passion. I teach guitar and system design, and I am working on my public speaking.',
    location: 'Pune, India',
    timezone: 'GMT+5:30',
    availability: 'Weekends',
    languages: ['English', 'Hindi', 'Marathi'],
    avatarColor: 'cyan',
    rating: 4.9,
    exchanges: 14,
    offers: [
      {
        id: 'o1',
        skill: 'Node.js',
        category: 'technology',
        level: 'Expert',
        description: 'APIs, queues, observability and deployment pipelines.',
        format: '1on1',
        availability: 'Weekends',
      },
      {
        id: 'o2',
        skill: 'Guitar',
        category: 'creative',
        level: 'Advanced',
        description: 'Chords, fingerstyle and your first three songs.',
        format: '1on1',
        availability: 'Weekends',
      },
      {
        id: 'o3',
        skill: 'SQL',
        category: 'data',
        level: 'Advanced',
        description: 'Schema design and pragmatic indexing.',
        format: 'project',
        availability: 'Flexible',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Public Speaking', category: 'business', priority: 'High', note: 'Meetup talks.' },
      { id: 'w2', skill: 'Spanish', category: 'languages', priority: 'Low', note: '' },
    ],
  }),

  mk('u-amara', 'Amara Nwosu', {
    headline: 'Product manager · storytelling coach',
    bio: 'I ship products and help people give talks that land. Looking to learn data skills to be more self-sufficient.',
    location: 'London, UK',
    timezone: 'GMT+0',
    availability: 'Weekday mornings',
    languages: ['English', 'Igbo'],
    avatarColor: 'indigo',
    rating: 4.8,
    exchanges: 11,
    offers: [
      {
        id: 'o1',
        skill: 'Public Speaking',
        category: 'business',
        level: 'Expert',
        description: 'Structure, delivery, handling nerves and Q&A.',
        format: 'group',
        availability: 'Weekday mornings',
      },
      {
        id: 'o2',
        skill: 'Product Management',
        category: 'business',
        level: 'Expert',
        description: 'Discovery, roadmaps and stakeholder alignment.',
        format: '1on1',
        availability: 'Weekday mornings',
      },
    ],
    wants: [
      { id: 'w1', skill: 'SQL', category: 'data', priority: 'High', note: 'Self-serve analytics.' },
      { id: 'w2', skill: 'Data Visualisation', category: 'data', priority: 'Medium', note: '' },
      { id: 'w3', skill: 'React', category: 'technology', priority: 'Low', note: '' },
    ],
  }),

  mk('u-hana', 'Hana Sato', {
    headline: 'Illustrator & motion designer · teaching Japanese',
    bio: 'Freelance illustrator for eight years. I teach drawing fundamentals and Japanese calligraphy aesthetics.',
    location: 'Kyoto, Japan',
    timezone: 'GMT+9',
    availability: 'Flexible',
    languages: ['Japanese', 'English'],
    avatarColor: 'pink',
    rating: 4.9,
    exchanges: 8,
    offers: [
      {
        id: 'o1',
        skill: 'Illustration',
        category: 'creative',
        level: 'Expert',
        description: 'Line, shape, colour and building a daily sketch habit.',
        format: '1on1',
        availability: 'Flexible',
      },
      {
        id: 'o2',
        skill: 'Japanese',
        category: 'languages',
        level: 'Expert',
        description: 'Kanji through stories, handwriting and pronunciation.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
      {
        id: 'o3',
        skill: 'Video Editing',
        category: 'creative',
        level: 'Intermediate',
        description: 'Short-form editing and motion basics.',
        format: 'async',
        availability: 'Async only',
      },
    ],
    wants: [
      { id: 'w1', skill: 'React', category: 'technology', priority: 'High', note: 'Portfolio site.' },
      { id: 'w2', skill: 'SEO', category: 'marketing', priority: 'Medium', note: '' },
    ],
  }),

  mk('u-lucas', 'Lucas Meyer', {
    headline: 'Photographer · retoucher · ex-consultant',
    bio: 'I shoot editorial and product. I teach lighting with whatever gear you already own. Learning Excel modelling for a side business.',
    location: 'Berlin, Germany',
    timezone: 'GMT+1',
    availability: 'Weekends',
    languages: ['German', 'English'],
    avatarColor: 'teal',
    rating: 4.7,
    exchanges: 6,
    offers: [
      {
        id: 'o1',
        skill: 'Photography',
        category: 'creative',
        level: 'Expert',
        description: 'Natural light, one-light setups and editing workflow.',
        format: 'project',
        availability: 'Weekends',
      },
      {
        id: 'o2',
        skill: 'Video Editing',
        category: 'creative',
        level: 'Advanced',
        description: 'Colour, pacing and sound for short films.',
        format: '1on1',
        availability: 'Weekends',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Excel & Modelling', category: 'business', priority: 'High', note: 'Pricing my services.' },
      { id: 'w2', skill: 'Content Strategy', category: 'marketing', priority: 'Medium', note: '' },
    ],
  }),

  mk('u-priya', 'Priya Raman', {
    headline: 'Data analyst · yoga teacher',
    bio: 'Analyst by day, certified yoga instructor on weekends. I can teach both dashboarding and breathing techniques.',
    location: 'Chennai, India',
    timezone: 'GMT+5:30',
    availability: 'Weekday mornings',
    languages: ['English', 'Tamil', 'Hindi'],
    avatarColor: 'violet',
    rating: 4.8,
    exchanges: 10,
    offers: [
      {
        id: 'o1',
        skill: 'Data Visualisation',
        category: 'data',
        level: 'Expert',
        description: 'Clear charts, dashboard layout and avoiding chartjunk.',
        format: '1on1',
        availability: 'Weekday mornings',
      },
      {
        id: 'o2',
        skill: 'Excel & Modelling',
        category: 'business',
        level: 'Advanced',
        description: 'Financial models, pivots and automation.',
        format: 'group',
        availability: 'Weekday mornings',
      },
      {
        id: 'o3',
        skill: 'Yoga',
        category: 'wellness',
        level: 'Expert',
        description: 'Desk-worker sequences, mobility and breathwork.',
        format: 'group',
        availability: 'Weekends',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Python', category: 'technology', priority: 'High', note: 'Move beyond spreadsheets.' },
      { id: 'w2', skill: 'Public Speaking', category: 'business', priority: 'Medium', note: '' },
    ],
  }),

  mk('u-noah', 'Noah Williams', {
    headline: 'Full-stack developer · language learner',
    bio: 'I have shipped apps in React and Node for six years. Currently learning Japanese and French for travel. I teach system design and interview prep.',
    location: 'Austin, USA',
    timezone: 'GMT-5',
    availability: 'Weekday evenings',
    languages: ['English'],
    avatarColor: 'indigo',
    rating: 4.6,
    exchanges: 5,
    offers: [
      {
        id: 'o1',
        skill: 'React',
        category: 'technology',
        level: 'Advanced',
        description: 'Hooks, data fetching patterns and performance.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
      {
        id: 'o2',
        skill: 'Node.js',
        category: 'technology',
        level: 'Advanced',
        description: 'REST, auth, queues and pragmatic architecture.',
        format: '1on1',
        availability: 'Weekday evenings',
      },
    ],
    wants: [
      { id: 'w1', skill: 'Japanese', category: 'languages', priority: 'High', note: '' },
      { id: 'w2', skill: 'French', category: 'languages', priority: 'Low', note: '' },
      { id: 'w3', skill: 'Yoga', category: 'wellness', priority: 'Medium', note: '' },
    ],
  }),
]

export const seedRequests = [
  {
    id: 'r1',
    fromId: 'u-maya',
    toId: 'u-alex',
    skill: 'React',
    offerSkill: 'Japanese',
    message:
      'Hi Alex! I would love to trade Japanese conversation practice for some React coaching — I want to build my own prototype. Are Tuesday evenings good?',
    status: 'pending',
    createdAt: '2026-04-08T09:20:00.000Z',
  },
  {
    id: 'r2',
    fromId: 'u-daniel',
    toId: 'u-alex',
    skill: 'TypeScript',
    offerSkill: 'Python',
    message:
      'Saw you teach TypeScript. I can swap Python/data help for a crash course on generics and testing.',
    status: 'accepted',
    createdAt: '2026-04-05T14:05:00.000Z',
  },
  {
    id: 'r3',
    fromId: 'u-alex',
    toId: 'u-ravi',
    skill: 'Node.js',
    offerSkill: 'React',
    message: 'Would you swap a Node architecture session for React performance tuning?',
    status: 'pending',
    createdAt: '2026-04-09T18:40:00.000Z',
  },
  {
    id: 'r4',
    fromId: 'u-sofia',
    toId: 'u-alex',
    skill: 'UI/UX Design',
    offerSkill: 'SEO',
    message: 'Your design critique would help a lot. Happy to audit your site for SEO in return.',
    status: 'completed',
    createdAt: '2026-03-21T11:10:00.000Z',
  },
]

export const demoStats = {
  members: 12480,
  skillsTraded: 31200,
  matchesMade: 8940,
  countries: 64,
}

export const testimonials = [
  {
    name: 'Maya Chen',
    role: 'Product Designer, Singapore',
    quote:
      'I traded three Japanese lessons for a React crash course and shipped my portfolio in a month. No course fees, no cold emails.',
    color: 'rose',
  },
  {
    name: 'Daniel Okafor',
    role: 'Data Scientist, Lagos',
    quote:
      'SkillBridge matched me with a designer who wanted Python help. Two sessions later my dashboards finally told a story.',
    color: 'emerald',
  },
  {
    name: 'Priya Raman',
    role: 'Data Analyst, Chennai',
    quote:
      'The matching page is shockingly good. It found people who wanted exactly the two things I can teach.',
    color: 'violet',
  },
]

export function loadDemoUsers() {
  try {
    const raw = localStorage.getItem('skillbridge.users.v1')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length) return parsed
    }
  } catch {
    /* ignore corrupt storage */
  }
  return seedUsers
}

export function loadDemoRequests() {
  try {
    const raw = localStorage.getItem('skillbridge.requests.v1')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    /* ignore corrupt storage */
  }
  return seedRequests
}
