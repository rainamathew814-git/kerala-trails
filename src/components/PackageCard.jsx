import { Link } from 'react-router-dom'
import BookmarkButton from './BookmarkButton.jsx'
import PackageImage from './PackageImage.jsx'
import { ClockIcon, PinIcon, StarIcon } from './Icons.jsx'
import { formatINR } from '../utils/format.js'

export default function PackageCard({ pkg }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-ink/10">
      <div className="relative">
        <PackageImage
          src={pkg.image}
          alt={`${pkg.title}, ${pkg.location}`}
          label={pkg.location}
          className="aspect-[4/3] w-full"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-ink">
          {pkg.category}
        </span>
        <BookmarkButton id={pkg.id} title={pkg.title} className="absolute right-3 top-3" />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <h2 className="font-display text-lg font-bold leading-snug">{pkg.title}</h2>
          <span className="mt-0.5 flex shrink-0 items-center gap-1 text-sm font-semibold">
            <StarIcon className="h-4 w-4 text-kasavu" />
            {pkg.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-ink/70">
          <PinIcon /> {pkg.location}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/70">
          <ClockIcon /> {pkg.duration}
        </p>
        <p className="mt-3 flex-1 text-sm text-ink/80">{pkg.summary}</p>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <p>
            <span className="font-display text-xl font-bold">{formatINR(pkg.pricePerPerson)}</span>
            <span className="text-sm text-ink/60"> per person</span>
          </p>
          <Link to={`/package/${pkg.id}`} className="btn-primary">
            View Details
          </Link>
        </div>
      </div>
    </article>
  )
}
