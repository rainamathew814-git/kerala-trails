export const CATEGORIES = ['All', 'Hill Station', 'Beach', 'Heritage', 'Adventure']

export default function CategoryPills({ active, onChange }) {
  return (
    <div role="group" aria-label="Filter by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {CATEGORIES.map((cat) => {
        const isActive = cat === active
        return (
          <button
            key={cat}
            type="button"
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? 'bg-lagoon text-white'
                : 'bg-white text-ink ring-1 ring-inset ring-ink/20 hover:bg-mist'
            }`}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
