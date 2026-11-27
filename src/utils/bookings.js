const KEY = 'kerala-trails:bookings'

function readAll() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || '{}')
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

export function saveBooking(booking) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [booking.ref]: booking }))
  } catch {
    /* storage unavailable: the confirmation still works from router state */
  }
}

export function getBooking(ref) {
  return readAll()[ref] || null
}
