import { Link } from 'react-router-dom'
import { Compass, Home } from 'lucide-react'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-7xl font-extrabold gradient-text">404</p>
      <h1 className="mt-3 text-2xl font-extrabold text-ink">This page wandered off</h1>
      <p className="mt-2 max-w-sm text-sm text-slate-500">
        The page you are looking for does not exist or has moved. Let us get you back to the
        community.
      </p>
      <div className="mt-6 flex gap-2">
        <Button to="/dashboard">
          <Home className="h-4 w-4" /> Dashboard
        </Button>
        <Button variant="secondary" to="/explore">
          <Compass className="h-4 w-4" /> Explore talent
        </Button>
      </div>
      <Link to="/" className="mt-6 text-sm font-semibold text-violet-600 hover:text-violet-700">
        Back to homepage
      </Link>
    </div>
  )
}
