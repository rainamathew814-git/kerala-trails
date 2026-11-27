import { Link, useLocation, useParams } from 'react-router-dom'
import { getBooking } from '../utils/bookings.js'
import { formatDate, formatINR, GST_PERCENT } from '../utils/format.js'
import { CheckIcon } from '../components/Icons.jsx'

export default function Confirmation() {
  const { ref } = useParams()
  const { state } = useLocation()
  const booking = state?.booking?.ref === ref ? state.booking : getBooking(ref)

  if (!booking) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold">We can't find that booking</h1>
        <p className="mt-3 text-ink/70">The reference may be wrong, or it was made in a different browser.</p>
        <Link to="/" className="btn-primary mt-6">Explore trips</Link>
      </div>
    )
  }

  const rows = [
    ['Trip', booking.title],
    ['Location', booking.location],
    ['Duration', booking.duration],
    ['Start date', formatDate(booking.startDate)],
    ['Travelers', booking.travelers],
    ['Lead traveler', booking.leadTraveler],
    ['Email', booking.email],
  ]

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lagoon text-white">
          <CheckIcon className="h-5 w-5" />
        </span>
        <h1 className="font-display text-3xl font-bold">Booking confirmed</h1>
      </div>

      <div className="mt-6 rounded-xl bg-white p-6 ring-1 ring-ink/10">
        <p className="text-sm text-ink/70">Booking reference</p>
        <p className="font-display text-3xl font-bold tracking-wide">{booking.ref}</p>

        <dl className="mt-6 divide-y divide-ink/10 text-sm">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-4 py-2.5">
              <dt className="text-ink/70">{label}</dt>
              <dd className="text-right font-semibold">{value}</dd>
            </div>
          ))}
        </dl>

        <dl className="mt-4 space-y-2 border-t border-ink/15 pt-4 text-sm">
          <div className="flex justify-between">
            <dt>Subtotal</dt><dd>{formatINR(booking.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>GST ({GST_PERCENT}%)</dt><dd>{formatINR(booking.gst)}</dd>
          </div>
          <div className="flex justify-between text-base font-bold">
            <dt>Grand total</dt><dd>{formatINR(booking.total)}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/" className="btn-primary">Explore more trips</Link>
        <Link to="/saved" className="btn-secondary">View saved trips</Link>
      </div>
    </div>
  )
}
