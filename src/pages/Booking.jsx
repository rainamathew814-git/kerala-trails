import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import packages from '../data/packages.json'
import PackageImage from '../components/PackageImage.jsx'
import { calcCost, formatDate, formatINR, GST_PERCENT, makeBookingRef, tomorrowISO } from '../utils/format.js'
import { saveBooking } from '../utils/bookings.js'
import NotFound from './NotFound.jsx'

const MIN_TRAVELERS = 1
const MAX_TRAVELERS = 10

export default function Booking() {
  const { id } = useParams()
  const navigate = useNavigate()
  const pkg = packages.find((p) => p.id === id)

  const [travelers, setTravelers] = useState(2)
  const [startDate, setStartDate] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState({})

  if (!pkg) return <NotFound message="We couldn't find that trip." />

  const minDate = tomorrowISO()
  const { subtotal, gst, total } = calcCost(pkg.pricePerPerson, travelers)

  const validate = () => {
    const e = {}
    if (!name.trim()) e.name = 'Enter the lead traveler’s full name.'
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) e.email = 'Enter a valid email address.'
    if (!startDate) e.startDate = 'Choose a start date.'
    else if (startDate < minDate) e.startDate = 'Start date must be tomorrow or later.'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    const booking = {
      ref: makeBookingRef(),
      packageId: pkg.id,
      title: pkg.title,
      location: pkg.location,
      duration: pkg.duration,
      leadTraveler: name.trim(),
      email: email.trim(),
      travelers,
      startDate,
      pricePerPerson: pkg.pricePerPerson,
      subtotal,
      gst,
      total,
      bookedAt: new Date().toISOString(),
    }
    saveBooking(booking)
    navigate(`/book/${pkg.id}/confirmed/${booking.ref}`, { replace: true, state: { booking } })
  }

  const fieldClass = (key) =>
    `mt-1 w-full rounded-lg border-0 bg-white px-3 py-2.5 ring-1 ring-inset ${errors[key] ? 'ring-coral' : 'ring-ink/25'}`

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link to={`/package/${pkg.id}`} className="text-sm font-semibold text-lagoon hover:underline">
        Back to trip details
      </Link>
      <h1 className="mt-3 font-display text-3xl font-bold">Book your trip</h1>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl bg-white p-6 ring-1 ring-ink/10">
            <h2 className="font-display text-xl font-bold">Trip details</h2>

            <div className="mt-5">
              <p className="text-sm font-semibold" id="travelers-label">Number of travelers</p>
              <div className="mt-2 inline-flex items-center rounded-lg ring-1 ring-inset ring-ink/25" role="group" aria-labelledby="travelers-label">
                <button
                  type="button"
                  onClick={() => setTravelers((t) => Math.max(MIN_TRAVELERS, t - 1))}
                  disabled={travelers <= MIN_TRAVELERS}
                  aria-label="Remove one traveler"
                  className="h-11 w-11 text-xl font-bold hover:bg-mist disabled:opacity-40"
                >
                  −
                </button>
                <output aria-live="polite" className="w-12 text-center text-lg font-bold">{travelers}</output>
                <button
                  type="button"
                  onClick={() => setTravelers((t) => Math.min(MAX_TRAVELERS, t + 1))}
                  disabled={travelers >= MAX_TRAVELERS}
                  aria-label="Add one traveler"
                  className="h-11 w-11 text-xl font-bold hover:bg-mist disabled:opacity-40"
                >
                  +
                </button>
              </div>
              <p className="mt-1 text-xs text-ink/60">Up to {MAX_TRAVELERS} travelers per booking.</p>
            </div>

            <div className="mt-5">
              <label htmlFor="start-date" className="text-sm font-semibold">Start date</label>
              <input
                id="start-date"
                type="date"
                min={minDate}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                aria-invalid={!!errors.startDate}
                className={`${fieldClass('startDate')} sm:max-w-xs`}
              />
              {errors.startDate && <p className="mt-1 text-sm text-coral">{errors.startDate}</p>}
            </div>
          </section>

          <section className="rounded-xl bg-white p-6 ring-1 ring-ink/10">
            <h2 className="font-display text-xl font-bold">Lead traveler</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-semibold">Full name</label>
                <input id="name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={fieldClass('name')} />
                {errors.name && <p className="mt-1 text-sm text-coral">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="text-sm font-semibold">Email</label>
                <input id="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} className={fieldClass('email')} />
                {errors.email && <p className="mt-1 text-sm text-coral">{errors.email}</p>}
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-xl bg-white ring-1 ring-ink/10">
            <PackageImage src={pkg.image} alt="" label={pkg.location} className="aspect-[16/7] w-full" />
            <div className="p-6">
              <h2 className="font-display text-lg font-bold leading-snug">{pkg.title}</h2>
              <p className="text-sm text-ink/70">{pkg.duration}</p>

              <dl className="mt-5 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt>{formatINR(pkg.pricePerPerson)} × {travelers} {travelers === 1 ? 'traveler' : 'travelers'}</dt>
                  <dd>{formatINR(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>GST ({GST_PERCENT}%)</dt>
                  <dd>{formatINR(gst)}</dd>
                </div>
                <div className="flex justify-between border-t border-ink/15 pt-3 text-base font-bold">
                  <dt>Grand total</dt>
                  <dd>{formatINR(total)}</dd>
                </div>
              </dl>
              {startDate && <p className="mt-3 text-sm text-ink/70">Starts {formatDate(startDate)}</p>}

              <button type="submit" className="btn-primary mt-5 w-full">Confirm booking</button>
              <p className="mt-2 text-center text-xs text-ink/60">No payment is taken. This is a demo.</p>
            </div>
          </div>
        </aside>
      </form>
    </div>
  )
}
