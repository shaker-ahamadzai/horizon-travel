import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Users,
  X,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { packages } from '../data/packages.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PackageCard from '../components/ui/PackageCard.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import formatCurrency from '../utils/formatCurrency.js'

function getRelatedPackages(travelPackage) {
  return packages
    .filter((candidate) => candidate.id !== travelPackage.id)
    .map((candidate) => {
      const sameDestination =
        candidate.destination.slug === travelPackage.destination.slug
      const sameCategory =
        candidate.experienceCategory === travelPackage.experienceCategory

      return {
        candidate,
        score: (sameDestination ? 2 : 0) + (sameCategory ? 1 : 0),
      }
    })
    .sort((first, second) => second.score - first.score)
    .slice(0, 3)
    .map(({ candidate }) => candidate)
}

function PackageNotFound() {
  return (
    <>
      <PageMetadata
        title="Journey not found | Horizon Travel"
        description="That travel package could not be found. Explore Horizon Travel's curated collection to find another journey."
      />
      <Container className="py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            Journey not found
          </p>
          <h1 className="font-display text-5xl font-medium leading-tight text-forest sm:text-6xl">
            This journey has left the itinerary.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
            The package may have changed, or the address may be misspelled.
            Explore our collection to find a different way to travel.
          </p>
          <Button to="/packages" variant="secondary" className="mt-8">
            <ArrowLeft aria-hidden="true" size={16} />
            Browse travel packages
          </Button>
        </div>
      </Container>
    </>
  )
}

function PackageDetailPage() {
  const { packageId } = useParams()
  const travelPackage = packages.find(
    (item) => item.slug === packageId,
  )

  if (!travelPackage) {
    return <PackageNotFound />
  }

  const relatedPackages = getRelatedPackages(travelPackage)
  const destinationPath = `/destinations/${travelPackage.destination.slug}`
  const bookingPath = `/booking?package=${encodeURIComponent(travelPackage.slug)}`
  const formattedPrice = formatCurrency(
    travelPackage.pricePerPerson,
    travelPackage.currency,
  )

  return (
    <article>
      <PageMetadata
        title={`${travelPackage.name} | Horizon Travel`}
        description={travelPackage.shortDescription}
      />
      <section className="relative isolate min-h-[440px] overflow-hidden bg-forest text-white sm:min-h-[540px] lg:min-h-[630px]">
        <ImageTreatment
          src={travelPackage.mainImage.src}
          alt={travelPackage.mainImage.alt}
          priority
          className="absolute inset-0 h-full w-full"
          imageClassName="object-[center_52%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101916]/70 via-[#101916]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/70 via-transparent to-[#101916]/10" />
        <Container className="relative flex min-h-[440px] flex-col justify-end pb-10 pt-28 sm:min-h-[540px] sm:pb-14 lg:min-h-[630px]">
          <Link
            to="/packages"
            className="mb-auto inline-flex items-center gap-2 self-start pt-5 text-xs text-white/85 transition hover:text-white"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            All journeys
          </Link>
          <Link
            to={destinationPath}
            className="self-start text-[10px] font-semibold uppercase tracking-[0.19em] text-white/80 transition hover:text-white"
          >
            {travelPackage.destination.name},{' '}
            {travelPackage.destination.country}
            <span className="px-2 text-[#D4BC8D]" aria-hidden="true">
              ·
            </span>
            {travelPackage.experienceCategory}
          </Link>
          <h1 className="mt-3 max-w-5xl font-display text-5xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[88px]">
            {travelPackage.name}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            {travelPackage.shortDescription}
          </p>
        </Container>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
            <div className="max-w-3xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                The journey
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                Made for the moments in between.
              </h2>
              <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {travelPackage.fullDescription}
              </p>
              <Link
                to={destinationPath}
                className="mt-6 inline-flex items-center gap-2 border-b border-forest/25 pb-1 text-sm font-medium text-forest transition hover:border-forest"
              >
                Discover {travelPackage.destination.name}
                <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>

            <aside className="self-start border border-line bg-white/70 p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                Starting from
              </p>
              <p className="mt-2 font-display text-4xl text-forest">
                {formattedPrice}
                <span className="ml-1 font-sans text-xs text-muted">
                  / person
                </span>
              </p>
              <p className="mt-2 text-xs text-muted">
                Price is per person in {travelPackage.currency}.
              </p>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <dt className="flex items-center gap-2 text-xs text-muted">
                    <Clock3
                      aria-hidden="true"
                      size={15}
                      className="text-gold"
                    />
                    Duration
                  </dt>
                  <dd className="text-xs font-medium text-ink">
                    {travelPackage.durationDays} days /{' '}
                    {travelPackage.durationNights} nights
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <dt className="flex items-center gap-2 text-xs text-muted">
                    <Users
                      aria-hidden="true"
                      size={15}
                      className="text-gold"
                    />
                    Group size
                  </dt>
                  <dd className="text-xs font-medium text-ink">
                    {travelPackage.groupSize.min}–{travelPackage.groupSize.max}{' '}
                    travelers
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-3.5">
                  <dt className="flex items-center gap-2 text-xs text-muted">
                    <CalendarDays
                      aria-hidden="true"
                      size={15}
                      className="text-gold"
                    />
                    Availability
                  </dt>
                  <dd className="max-w-[170px] text-right text-xs font-medium text-ink">
                    {travelPackage.availabilityDescription}
                  </dd>
                </div>
              </dl>
              <Button to={bookingPath} className="mt-6 w-full">
                Ask about this journey
                <ArrowRight aria-hidden="true" size={16} />
              </Button>
              <p className="mt-3 text-center text-[10px] leading-5 text-muted">
                A no-obligation enquiry. No payment is taken here.
              </p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-white/45 py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Day by day
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                The shape of your days.
              </h2>
              <div className="mt-8 divide-y divide-line border-y border-line">
                {travelPackage.itinerary.map((day) => (
                  <details key={day.day} className="group">
                    <summary className="grid cursor-pointer list-none grid-cols-[52px_1fr_auto] items-center gap-3 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:grid-cols-[70px_1fr_auto] sm:gap-5">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-gold-ink">
                        Day {String(day.day).padStart(2, '0')}
                      </span>
                      <span className="font-display text-xl text-forest sm:text-2xl">
                        {day.title}
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        size={18}
                        className="text-muted transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <p className="pb-5 pl-[65px] pr-7 text-sm leading-7 text-muted sm:pl-[95px]">
                      {day.description}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <aside className="self-start border border-line bg-canvas p-5 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-gold-ink">
                A few reasons to go
              </p>
              <h2 className="mt-2 font-display text-2xl text-forest">
                The highlights
              </h2>
              <ul className="mt-5 space-y-4">
                {travelPackage.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm leading-6 text-ink"
                  >
                    <Check
                      aria-hidden="true"
                      size={16}
                      className="mt-1 shrink-0 text-gold"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Your stay
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                Considered places to rest.
              </h2>
              <p className="mt-4 text-sm font-medium text-forest">
                {travelPackage.accommodation.style}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted sm:text-base">
                {travelPackage.accommodation.details}
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="border-t border-line pt-5">
                <h3 className="font-display text-2xl text-forest">
                  Included
                </h3>
                <ul className="mt-4 space-y-3">
                  {travelPackage.includedServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                    >
                      <Check
                        aria-hidden="true"
                        size={15}
                        className="mt-1 shrink-0 text-forest"
                      />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-line pt-5">
                <h3 className="font-display text-2xl text-forest">
                  Not included
                </h3>
                <ul className="mt-4 space-y-3">
                  {travelPackage.excludedServices.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-sm leading-6 text-muted"
                    >
                      <X
                        aria-hidden="true"
                        size={15}
                        className="mt-1 shrink-0 text-gold"
                      />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white/45 py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Through the lens
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                Scenes from the journey.
              </h2>
            </div>
            <span className="text-xs text-muted">
              {travelPackage.gallery.length} moments
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {travelPackage.gallery.map((image, index) => (
              <figure
                key={image.src}
                className="group relative aspect-[1.1] overflow-hidden bg-forest sm:aspect-auto sm:min-h-[380px]"
              >
                <ImageTreatment
                  src={image.src}
                  alt={image.alt}
                  className="absolute inset-0 h-full w-full"
                  imageClassName="transition duration-700 group-hover:scale-[1.035]"
                />
                <figcaption className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.16em] text-white drop-shadow">
                  {travelPackage.destination.name} · 0{index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Keep exploring
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                You might also like.
              </h2>
            </div>
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest transition hover:text-gold-ink"
            >
              All journeys
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedPackages.map((relatedPackage) => (
              <PackageCard
                key={relatedPackage.id}
                travelPackage={relatedPackage}
              />
            ))}
          </div>
        </Container>
      </section>
    </article>
  )
}

export default PackageDetailPage
