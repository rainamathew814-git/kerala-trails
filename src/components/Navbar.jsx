import { Link, NavLink } from 'react-router-dom'
import { useSaved } from '../context/SavedContext.jsx'

const linkClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold transition-colors ${
    isActive ? 'bg-white/15 text-white' : 'text-white/75 hover:text-white'
  }`

export default function Navbar() {
  const { count } = useSaved()

  return (
    <header className="sticky top-0 z-30 bg-ink text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          Kerala Trails
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Explore
          </NavLink>
          <NavLink to="/saved" className={linkClass}>
            Saved
            <span
              aria-label={`${count} saved trips`}
              className="min-w-[1.5rem] rounded-full bg-kasavu px-1.5 py-0.5 text-center text-xs font-bold text-ink"
            >
              {count}
            </span>
          </NavLink>
        </nav>
      </div>
      <div className="kasavu" aria-hidden="true" />
    </header>
  )
}
