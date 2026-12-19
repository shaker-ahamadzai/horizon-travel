import { ArrowUpRight, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import formatCurrency from '../../utils/formatCurrency.js'
import ImageTreatment from './ImageTreatment.jsx'

function PackageCard({ travelPackage, featured = false, className = '' }) {
  const price = formatCurrency(
    travelPackage.pricePerPerson,
    travelPackage.currency,
  )

  return (
    <Link
      to={`/packages/${travelPackage.slug}`}
      className={`group flex h-full flex-col border border-line bg-white/55 transition duration-300 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_16px_40px_-28px_rgba(24,61,50,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${className}`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? 'aspect-[1.55]' : 'aspect-[1.35]'
        }`}
      >
        <ImageTreatment
          src={travelPackage.mainImage.src}
          alt={travelPackage.mainImage.alt}
          className="absolute inset-0 h-full w-full"
          imageClassName="transition duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 bg-canvas/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] text-forest">
          {travelPackage.experienceCategory}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-ink">
          {travelPackage.destination.name},{' '}
          {travelPackage.destination.country}
        </p>
        <h3 className="mt-2 font-display text-2xl font-medium leading-tight text-forest sm:text-[27px]">
          {travelPackage.name}
        </h3>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-7">
          <div className="space-y-2 text-xs text-muted">
            <p className="flex items-center gap-2">
              <Clock3 aria-hidden="true" size={14} />
              {travelPackage.durationDays} days ·{' '}
              {travelPackage.durationNights} nights
            </p>
            <p>
              From{' '}
              <span className="font-semibold text-ink">
                {price}
              </span>{' '}
              <span className="text-[10px]">per person</span>
            </p>
          </div>
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-forest transition duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-white">
            <ArrowUpRight aria-hidden="true" size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default PackageCard
