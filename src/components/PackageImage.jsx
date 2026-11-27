import { useState } from 'react'

// Shows the photo, or a branded gradient with the place name if the URL fails to load.
export default function PackageImage({ src, alt, label, className = '' }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-end bg-gradient-to-br from-lagoon to-ink p-4 ${className}`}
      >
        <span className="font-display text-lg font-bold text-white/90">{label}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
