import { Link, useParams } from 'react-router-dom'
import packages from '../data/packages.json'
import PackageImage from '../components/PackageImage.jsx'
import BookmarkButton from '../components/BookmarkButton.jsx'
import { CheckIcon, ClockIcon, CrossIcon, PinIcon, StarIcon } from '../components/Icons.jsx'
import { formatINR } from '../utils/format.js'
import NotFound from './NotFound.jsx'

export default function PackageDetail() {
  const { id } = useParams()
  const pkg = packages.find((p) => p.id === id)
  if (!pkg) return <NotFound message="We couldn't find that trip." />

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to="/" className="text-sm font-semibold text-lagoon hover:underline">
        Back to all trips
      </Link>

      <PackageImage
        src={pkg.image}
        alt={`${pkg.title}, ${pkg.location}`}
        label={pkg.location}
        className="mt-4 aspect-[16/9] w-full rounded-xl md:aspect-[21/9]"
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-sm font-semibold text-lagoon">{pkg.category}</p>
          <h1 className="mt-1 font-display text-3xl font-bold leading-tight sm:text-4xl">{pkg.title}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink/80">
            <span className="flex items-center gap-1.5"><PinIcon /> {pkg.location}</span>
            <span className="flex items-center gap-1.5"><ClockIcon /> {pkg.duration}</span>
            <span className="flex items-center gap-1.5 font-semibold">
              <StarIcon className="h-4 w-4 text-kasavu" /> {pkg.rating.toFixed(1)}
            </span>
          </div>

          <p className="mt-6 max-w-prose text-lg text-ink/85">{pkg.summary}</p>

          <h2 className="mt-10 font-display text-2xl font-bold">Highlights</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {pkg.highlights.map((h) => (
              <li key={h} className="rounded-full bg-mist px-3.5 py-1.5 text-sm font-medium">{h}</li>
            ))}
          </ul>

          <h2 className="mt-10 font-display text-2xl font-bold">Day-by-day itinerary</h2>
          <ol className="mt-4 space-y-5 border-l-2 border-kasavu/60 pl-6">
            {pkg.itinerary.map((d) => (
              <li key={d.day} className="relative">
                <span className="absolute -left-[2.15rem] top-0 flex h-7 w-7 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
                  {d.day}
                </span>
                <h3 className="font-display text-lg font-bold">Day {d.day}: {d.title}</h3>
                <p className="mt-1 max-w-prose text-ink/80">{d.details}</p>
              </li>
            ))}
          </ol>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <section aria-labelledby="inc">
              <h2 id="inc" className="font-display text-xl font-bold">What's included</h2>
              <ul className="mt-3 space-y-2">
                {pkg.inclusions.map((i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-lagoon" /> {i}
                  </li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="exc">
              <h2 id="exc" className="font-display text-xl font-bold">Not included</h2>
              <ul className="mt-3 space-y-2">
                {pkg.exclusions.map((e) => (
                  <li key={e} className="flex gap-2 text-sm text-ink/80">
                    <CrossIcon className="mt-0.5 h-4 w-4 shrink-0 text-coral" /> {e}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl bg-white p-6 ring-1 ring-ink/10">
            <p className="text-sm text-ink/70">Price per person</p>
            <p className="font-display text-3xl font-bold">{formatINR(pkg.pricePerPerson)}</p>
            <p className="mt-1 text-xs text-ink/60">5% GST is added at checkout.</p>
            <Link to={`/book/${pkg.id}`} className="btn-primary mt-5 w-full">
              Book This Trip
            </Link>
            <div className="mt-3 flex justify-center">
              <BookmarkButton id={pkg.id} title={pkg.title} withLabel />
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
