import { Link } from 'react-router-dom'
import packages from '../data/packages.json'
import { useSaved } from '../context/SavedContext.jsx'
import PackageCard from '../components/PackageCard.jsx'

export default function Saved() {
  const { savedIds } = useSaved()
  const savedPackages = packages.filter((p) => savedIds.includes(p.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="font-display text-3xl font-bold">Saved trips</h1>
      <p className="mt-1 text-ink/70">
        {savedPackages.length > 0
          ? `${savedPackages.length} saved. Use the heart on a card to remove it.`
          : 'Trips you save will show up here.'}
      </p>

      {savedPackages.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {savedPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl bg-white p-10 text-center ring-1 ring-ink/10">
          <p className="font-display text-xl font-bold">Nothing saved yet</p>
          <p className="mt-2 text-ink/70">Tap the heart on any trip to keep it here for later.</p>
          <Link to="/" className="btn-primary mt-5">Explore trips</Link>
        </div>
      )}
    </div>
  )
}
