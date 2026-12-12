import { Link } from 'react-router-dom'
import { Github, Linkedin, Twitter } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

export default function Footer() {
  const { toast } = useToast()
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page py-10">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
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
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              Trade what you know for what you want to learn. A peer-to-peer skill exchange
              network for curious people.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link to="/explore" className="hover:text-violet-600">Explore talent</Link></li>
              <li><Link to="/matches" className="hover:text-violet-600">Smart matching</Link></li>
              <li><Link to="/offer" className="hover:text-violet-600">Offer a skill</Link></li>
              <li><Link to="/learn" className="hover:text-violet-600">Request a skill</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Get started</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li><Link to="/register" className="hover:text-violet-600">Create an account</Link></li>
              <li><Link to="/login" className="hover:text-violet-600">Sign in</Link></li>
              <li><Link to="/dashboard" className="hover:text-violet-600">Dashboard</Link></li>
              <li><Link to="/profile" className="hover:text-violet-600">Profile</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink">Stay in the loop</h4>
            <p className="mt-3 text-sm text-slate-500">
              Product updates and community stories. No spam.
            </p>
            <form
              className="mt-3 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                const input = e.currentTarget.elements[0]
                toast(`Thanks! We will keep ${input.value} posted.`, 'success')
                e.currentTarget.reset()
              }}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="input-base h-10 flex-1 text-sm"
              />
              <button
                type="submit"
                className="h-10 shrink-0 rounded-xl bg-violet-600 px-3.5 text-sm font-semibold text-white transition hover:bg-violet-700"
              >
                Join
              </button>
            </form>
            <div className="mt-4 flex gap-2">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <span
                  key={i}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-500"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} SkillBridge. Built for the hackathon demo.</p>
          <p className="flex items-center gap-4">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Community guidelines</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
