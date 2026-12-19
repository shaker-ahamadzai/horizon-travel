import { ImageOff } from 'lucide-react'
import { useState } from 'react'

function ImageTreatment({
  src,
  alt,
  className = '',
  imageClassName = '',
  priority = false,
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <div className={`overflow-hidden bg-forest/10 ${className}`}>
      {hasError ? (
        <div
          role="img"
          aria-label={`Image unavailable: ${alt}`}
          className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-forest/15 via-gold/10 to-forest/25 text-forest/70"
        >
          <ImageOff aria-hidden="true" size={25} strokeWidth={1.3} />
          <span className="text-xs tracking-wide">A view is on its way</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${imageClassName}`}
        />
      )}
    </div>
  )
}

export default ImageTreatment
