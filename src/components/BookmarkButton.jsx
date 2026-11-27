import { useSaved } from '../context/SavedContext.jsx'
import { HeartIcon } from './Icons.jsx'

export default function BookmarkButton({ id, title, withLabel = false, className = '' }) {
  const { isSaved, toggleSaved } = useSaved()
  const saved = isSaved(id)
  const label = saved ? `Remove ${title} from saved trips` : `Save ${title}`

  return (
    <button
      type="button"
      onClick={() => toggleSaved(id)}
      aria-pressed={saved}
      aria-label={label}
      className={`inline-flex items-center gap-2 rounded-full transition-colors ${
        saved ? 'bg-coral text-white' : 'bg-white/95 text-ink hover:text-coral'
      } ${withLabel ? 'px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-ink/15' : 'h-9 w-9 justify-center shadow'} ${className}`}
    >
      <HeartIcon filled={saved} />
      {withLabel && <span>{saved ? 'Saved' : 'Save trip'}</span>}
    </button>
  )
}
