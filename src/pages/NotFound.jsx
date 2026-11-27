import { Link } from 'react-router-dom'

export default function NotFound({ message = 'That page doesn’t exist.' }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center sm:px-6">
      <h1 className="font-display text-3xl font-bold">{message}</h1>
      <p className="mt-3 text-ink/70">Head back to the list and pick another trip.</p>
      <Link to="/" className="btn-primary mt-6">Explore trips</Link>
    </div>
  )
}
