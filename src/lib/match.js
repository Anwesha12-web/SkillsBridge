// Deterministic matching engine for the demo data set.
// Score is explainable: every component maps to a visible reason chip.

const norm = (s) => (s || '').trim().toLowerCase()

export function computeMatch(me, other) {
  if (!me || !other || me.id === other.id) {
    return { score: 0, reasons: [], teachMe: [], learnFromMe: [], sharedCategories: [] }
  }

  const myWants = me.wants || []
  const myOffers = me.offers || []
  const theirOffers = other.offers || []
  const theirWants = other.wants || []

  const teachMe = theirOffers.filter((o) => myWants.some((w) => norm(w.skill) === norm(o.skill)))
  const learnFromMe = theirWants.filter((w) => myOffers.some((o) => norm(o.skill) === norm(w.skill)))

  const wantCoverage = myWants.length ? teachMe.length / myWants.length : 0
  const barter = Math.min(1, learnFromMe.length / 2)

  const myWantCats = new Set(myWants.map((w) => w.category))
  const theirOfferCats = new Set(theirOffers.map((o) => o.category))
  let catOverlap = 0
  myWantCats.forEach((c) => {
    if (theirOfferCats.has(c)) catOverlap += 1
  })
  const catScore = myWantCats.size ? Math.min(1, catOverlap / myWantCats.size) : 0

  const ratingScore = Math.min(1, (other.rating || 4.5) / 5)
  const availabilityBonus = other.availability === 'Flexible' ? 1 : 0.7

  let score =
    52 * wantCoverage +
    24 * barter +
    10 * catScore +
    8 * ratingScore +
    6 * availabilityBonus

  // Small deterministic tie-breaker so ordering is stable.
  score += (other.exchanges || 0) / 100
  score = Math.max(0, Math.min(99, Math.round(score)))

  const reasons = []
  if (teachMe.length) {
    reasons.push({
      type: 'teach',
      label: `Teaches ${teachMe.map((s) => s.skill).join(', ')}`,
    })
  }
  if (learnFromMe.length) {
    reasons.push({
      type: 'barter',
      label: `Wants to learn ${learnFromMe.map((s) => s.skill).join(', ')} from you`,
    })
  }
  if (catScore > 0 && !teachMe.length) {
    reasons.push({ type: 'category', label: `Shares your interest in ${[...myWantCats][0]}` })
  }
  if (other.availability === 'Flexible') {
    reasons.push({ type: 'availability', label: 'Flexible availability' })
  }
  if (other.rating >= 4.8) {
    reasons.push({ type: 'rating', label: `${other.rating}★ from ${other.exchanges} exchanges` })
  }

  return {
    score,
    reasons,
    teachMe,
    learnFromMe,
    sharedCategories: [...myWantCats].filter((c) => theirOfferCats.has(c)),
  }
}

export function rankMatches(me, users) {
  return users
    .filter((u) => u.id !== me.id)
    .map((u) => ({ user: u, ...computeMatch(me, u) }))
    .sort((a, b) => b.score - a.score)
}

export function skillById(list, name) {
  return list.find((s) => norm(s.skill) === norm(name))
}
