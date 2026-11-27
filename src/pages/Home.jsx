import { useMemo, useState } from 'react'
import packages from '../data/packages.json'
import SearchBar from '../components/SearchBar.jsx'
import CategoryPills from '../components/CategoryPills.jsx'
import SortSelect from '../components/SortSelect.jsx'
import PackageCard from '../components/PackageCard.jsx'

export default function Home() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = packages.filter((p) => {
      const matchesCategory = category === 'All' || p.category === category
      const matchesQuery = !q || p.title.toLowerCase().includes(q) || p.location.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })
    const sorted = [...filtered]
    if (sort === 'price-asc') sorted.sort((a, b) => a.pricePerPerson - b.pricePerPerson)
    if (sort === 'price-desc') sorted.sort((a, b) => b.pricePerPerson - a.pricePerPerson)
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    return sorted
  }, [query, category, sort])

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setSort('featured')
  }

  return (
    <>
      <section className="bg-ink pb-12 pt-10 text-white sm:pb-16 sm:pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h1 className="max-w-2xl font-display text-4xl font-bold leading-tight sm:text-5xl">
            Pick a trip. See every day of it before you book.
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/80">
            Hill stations, backwaters, ruins and rivers across Kerala and South India, with full itineraries and clear prices.
          </p>
          <div className="mt-8 max-w-2xl">
            <SearchBar value={query} onChange={setQuery} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CategoryPills active={category} onChange={setCategory} />
          <SortSelect value={sort} onChange={setSort} />
        </div>

        <p className="mt-6 text-sm text-ink/70" aria-live="polite">
          Showing {results.length} of {packages.length} trips
        </p>

        {results.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {results.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-xl bg-white p-10 text-center ring-1 ring-ink/10">
            <p className="font-display text-xl font-bold">No trips match your search</p>
            <p className="mt-2 text-ink/70">Try a different place name or switch the category back to All.</p>
            <button type="button" onClick={resetFilters} className="btn-primary mt-5">
              Clear search and filters
            </button>
          </div>
        )}
      </section>
    </>
  )
}
