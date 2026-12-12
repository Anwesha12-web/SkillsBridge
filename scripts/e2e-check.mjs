import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const BASE = 'http://localhost:5173'
const OUT = 'screens'
fs.mkdirSync(OUT, { recursive: true })

const errors = []
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function clickText(page, text) {
  const ok = await page.evaluate((t) => {
    const els = [...document.querySelectorAll('button, a')]
    const el = els.find((e) => (e.textContent || '').trim().toLowerCase().includes(t.toLowerCase()))
    if (el) {
      el.click()
      return true
    }
    return false
  }, text)
  if (!ok) throw new Error(`Could not find clickable element with text: ${text}`)
}

async function shot(page, name, fullPage = false) {
  await sleep(500)
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage })
  console.log(`  screenshot -> ${name}.png`)
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1440,1000'],
  defaultViewport: { width: 1440, height: 1000 },
})

const page = await browser.newPage()
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}`))
page.on('console', (m) => {
  if (m.type() === 'error') {
    const t = m.text()
    if (!t.includes('favicon')) errors.push(`[console] ${t}`)
  }
})

async function go(path, label) {
  console.log(`\n▶ ${path}`)
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0', timeout: 30000 })
  await sleep(400)
  if (label) await shot(page, label)
}

try {
  // 1. Landing, desktop
  await go('/', '01-landing-desktop')
  const hero = await page.$eval('h1', (el) => el.textContent)
  console.log(`  hero: ${hero.trim().slice(0, 60)}`)

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await sleep(600)
  await page.screenshot({ path: `${OUT}/02-landing-bottom.png` })

  // 2. Mobile landing
  await page.setViewport({ width: 390, height: 844, isMobile: true })
  await go('/', '03-landing-mobile')
  await page.setViewport({ width: 1440, height: 1000 })

  // 3. Login page + demo login
  await go('/login', '04-login')
  await clickText(page, 'Alex Rivera')
  await page.waitForFunction(() => location.pathname === '/dashboard', { timeout: 15000 })
  await sleep(800)
  await shot(page, '05-dashboard')
  console.log('  logged in, path =', await page.evaluate(() => location.pathname))

  // 4. Explore + search
  await go('/explore', '06-explore')
  await page.type('input[aria-label="Search talent"]', 'Japanese')
  await sleep(600)
  const resultCount = await page.evaluate(() => {
    const el = [...document.querySelectorAll('p')].find((p) => p.textContent.includes('members found'))
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : 'n/a'
  })
  console.log(`  search result: ${resultCount}`)
  await shot(page, '07-explore-search')

  // filter by category chip
  await clickText(page, 'Languages')
  await sleep(500)
  await shot(page, '08-explore-filtered')

  // 5. Matches page
  await go('/matches', '09-matches')

  // 6. Open a member profile
  await go('/people/u-maya', '10-person-profile')
  const hasBio = await page.evaluate(() => document.body.innerText.includes('design lead'))
  console.log(`  profile bio rendered: ${hasBio}`)

  // 7. Requests: accept a pending incoming request
  await go('/requests', '11-requests')
  const beforeStatus = await page.evaluate(() => document.body.innerText.includes('pending'))
  await clickText(page, 'Accept')
  await sleep(700)
  await shot(page, '12-requests-accepted')
  const acceptedToast = await page.evaluate(() => document.body.innerText.includes('accepted'))
  console.log(`  pending before: ${beforeStatus} | accepted after: ${acceptedToast}`)

  // 8. Offer a skill
  await go('/offer', '13-offer-form')
  await page.type('#o-skill', 'Product Design')
  await page.type('#o-description', 'Portfolio reviews and design critique for early-career designers.')
  await clickText(page, 'Publish skill')
  await page.waitForFunction(() => location.pathname === '/profile', { timeout: 15000 })
  await sleep(700)
  await shot(page, '14-profile-after-offer')
  const offerAdded = await page.evaluate(() => document.body.innerText.includes('Product Design'))
  console.log(`  offer added to profile: ${offerAdded}`)

  // 9. Edit profile and save
  const headline = await page.$('#p-headline')
  await headline.click({ clickCount: 3 })
  await page.type('#p-headline', 'Frontend engineer, design systems and language swaps')
  await clickText(page, 'Save changes')
  await sleep(600)
  await shot(page, '15-profile-saved')
  console.log('  profile save toast:', await page.evaluate(() => document.body.innerText.includes('Profile saved')))

  // 10. Add learning goal
  await go('/learn', '16-learn-form')
  await page.type('#l-skill', 'Japanese')
  await clickText(page, 'Add goal')
  await page.waitForFunction(() => location.pathname === '/matches', { timeout: 15000 })
  await sleep(700)
  await shot(page, '17-matches-after-goal')

  // 11. Send an exchange request from a match card
  await clickText(page, 'Exchange')
  await sleep(500)
  await shot(page, '18-request-modal')
  const modalOpen = await page.evaluate(() => !!document.querySelector('[role="dialog"]'))
  console.log(`  request modal open: ${modalOpen}`)
  if (modalOpen) {
    await clickText(page, 'Send request')
    await sleep(800)
    await shot(page, '19-request-sent')
    console.log('  request toast:', await page.evaluate(() => document.body.innerText.includes('Exchange request sent')))
  }

  // 12. Mobile dashboard
  await page.setViewport({ width: 390, height: 844, isMobile: true })
  await go('/dashboard', '20-dashboard-mobile')
  await page.click('button[aria-label="Open menu"]')
  await sleep(400)
  await shot(page, '21-mobile-menu')
  await page.setViewport({ width: 1440, height: 1000 })

  // 13. 404
  await go('/does-not-exist', '22-not-found')

  // 14. Logout then register a brand-new account
  await go('/profile')
  await clickText(page, 'Sign out')
  await page.waitForFunction(() => location.pathname === '/', { timeout: 15000 })
  await sleep(400)
  console.log('  signed out -> landing')

  await go('/register', '23-register')
  await page.type('#name', 'Jordan Blake')
  await page.type('#reg-email', `jordan${Date.now()}@example.com`)
  await page.type('#reg-password', 'secret123')
  await page.type('#reg-confirm', 'secret123')
  await page.click('input[type="checkbox"]')
  await clickText(page, 'Create account')
  if (await page.evaluate(() => location.pathname === '/register')) {
    await sleep(600)
  }
  await page.waitForFunction(() => location.pathname === '/dashboard', { timeout: 15000 })
  await sleep(700)
  await shot(page, '24-registered-dashboard')
  const greeted = await page.evaluate(() => document.body.innerText.includes('Jordan'))
  console.log(`  new account logged in: ${greeted}`)

  console.log('\n=== RESULT ===')
  console.log(`errors captured: ${errors.length}`)
  errors.slice(0, 20).forEach((e) => console.log('  ' + e))
} catch (e) {
  console.error('\nE2E FAILED:', e.message)
  await page.screenshot({ path: `${OUT}/error-state.png` })
  console.error('errors so far:', errors)
  process.exitCode = 1
} finally {
  await browser.close()
}
