import { useEffect, useState } from 'react'

// Shows a product photo. If the file does not exist yet, falls back to a
// built-in placeholder drawing so the layout can be designed without photos.
export default function PullImage({ src, view, alt, style }) {
  const [failed, setFailed] = useState(false)

  useEffect(() => setFailed(false), [src])

  return (
    <img
      className="pull-img"
      data-view={view}
      src={failed ? `/assets/placeholder-${view}.svg` : src}
      alt={alt}
      style={style}
      draggable={false}
      onError={() => setFailed(true)}
    />
  )
}
