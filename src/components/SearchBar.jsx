import { SearchIcon } from './Icons.jsx'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <label htmlFor="trip-search" className="sr-only">
        Search trips by name or location
      </label>
      <SearchIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/50" />
      <input
        id="trip-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by trip name or place, e.g. Munnar"
        className="w-full rounded-xl border-0 bg-white py-4 pl-12 pr-4 text-base text-ink shadow-lg placeholder:text-ink/50"
      />
    </div>
  )
}
