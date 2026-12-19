import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import ImageTreatment from './ImageTreatment.jsx'

function DestinationCard({ destination, featured = false, className = '' }) {
  return (
    <Link
      to={`/destinations/${destination.slug}`}
      className={`group relative block min-h-[290px] overflow-hidden bg-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
        featured ? 'min-h-[430px] sm:min-h-[480px]' : ''
      } ${className}`}
    >
      <ImageTreatment
        src={destination.mainImage.src}
        alt={destination.mainImage.alt}
        className="absolute inset-0 h-full w-full"
        imageClassName="transition duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/80 via-[#101916]/10 to-transparent transition-colors duration-300 group-hover:from-[#101916]/90" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-white sm:p-6">
        <div className="max-w-sm">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
            {destination.country}
          </p>
          <h3 className="font-display text-3xl font-medium leading-none sm:text-4xl">
            {destination.name}
          </h3>
          <p className="mt-2 text-xs text-white/85 sm:text-sm">
            {destination.description}
          </p>
        </div>
        <span className="mb-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-white group-hover:text-forest">
          <ArrowUpRight aria-hidden="true" size={17} />
        </span>
      </div>
    </Link>
  )
}

export default DestinationCard
