import { ArrowLeft, ArrowRight, CalendarDays, Clock3, MapPin } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { destinations } from '../data/destinations.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import DestinationCard from '../components/ui/DestinationCard.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'

function getRelatedDestinations(destination) {
  return destinations
    .filter((candidate) => candidate.id !== destination.id)
    .map((candidate) => {
      const sharedCategories = candidate.categories.filter((category) =>
        destination.categories.includes(category),
      ).length
      const regionMatch = candidate.region === destination.region ? 2 : 0

      return {
        candidate,
        score: sharedCategories + regionMatch,
      }
    })
    .sort((first, second) => second.score - first.score)
    .slice(0, 3)
    .map(({ candidate }) => candidate)
}

function DestinationNotFound() {
  return (
    <>
      <PageMetadata
        title="Destination not found | Horizon Travel"
        description="That destination could not be found. Browse Horizon Travel's destination collection for somewhere new to explore."
      />
      <Container className="py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            Destination not found
          </p>
          <h1 className="font-display text-5xl font-medium leading-tight text-forest sm:text-6xl">
            This place is off our map.
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
            That destination may have moved, or the address may be misspelled.
            Explore the collection to find somewhere new.
          </p>
          <Button to="/destinations" variant="secondary" className="mt-8">
            <ArrowLeft aria-hidden="true" size={16} />
            Browse destinations
          </Button>
        </div>
      </Container>
    </>
  )
}

function DestinationDetailPage() {
  const { destinationId } = useParams()
  const destination = destinations.find(
    (item) => item.slug === destinationId,
  )

  if (!destination) {
    return <DestinationNotFound />
  }

  const relatedDestinations = getRelatedDestinations(destination)

  return (
    <article>
      <PageMetadata
        title={`${destination.name} travel guide | Horizon Travel`}
        description={destination.description}
      />
      <section className="relative isolate min-h-[430px] overflow-hidden bg-forest text-white sm:min-h-[530px] lg:min-h-[610px]">
        <ImageTreatment
          src={destination.mainImage.src}
          alt={destination.mainImage.alt}
          priority
          className="absolute inset-0 h-full w-full"
          imageClassName="object-[center_52%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#101916]/70 via-[#101916]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/65 via-transparent to-[#101916]/10" />
        <Container className="relative flex min-h-[430px] flex-col justify-end pb-10 pt-28 sm:min-h-[530px] sm:pb-14 lg:min-h-[610px]">
          <Link
            to="/destinations"
            className="mb-auto inline-flex items-center gap-2 self-start pt-5 text-xs text-white/85 transition hover:text-white"
          >
            <ArrowLeft aria-hidden="true" size={15} />
            All destinations
          </Link>
          <p className="text-[10px] font-semibold uppercase tracking-[0.19em] text-white/80">
            {destination.region} · {destination.country}
          </p>
          <h1 className="mt-3 max-w-4xl font-display text-6xl font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[92px]">
            {destination.name}
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">
            {destination.description}
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
            <div className="max-w-3xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                A closer look
              </p>
              <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
                A place to find your own rhythm.
              </h2>
              <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                {destination.fullDescription}
              </p>
            </div>

            <aside className="self-start border border-line bg-white/60 p-5 sm:p-6">
              <h2 className="font-display text-2xl text-forest">
                At a glance
              </h2>
              <dl className="mt-5 space-y-5">
                <div className="flex items-start gap-3">
                  <CalendarDays
                    aria-hidden="true"
                    size={17}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                      Best time to visit
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {destination.bestSeason}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3
                    aria-hidden="true"
                    size={17}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                      Recommended stay
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {destination.recommendedDuration}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    aria-hidden="true"
                    size={17}
                    className="mt-0.5 shrink-0 text-gold"
                  />
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                      Region
                    </dt>
                    <dd className="mt-1 text-sm text-ink">
                      {destination.region}
                    </dd>
                  </div>
                </div>
              </dl>
            </aside>
          </div>
        </Container>
      </section>

      <section className="bg-white/45 py-14 sm:py-20">
        <Container>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Through the lens
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                A few scenes from {destination.name}.
              </h2>
            </div>
            <span className="text-xs text-muted">
              {destination.gallery.length} moments
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
            {destination.gallery.map((image, index) => (
              <figure
                key={image.src}
                className="group relative aspect-[1.1] overflow-hidden bg-forest sm:aspect-auto sm:min-h-[430px]"
              >
                <ImageTreatment
                  src={image.src}
                  alt={image.alt}
                  className="absolute inset-0 h-full w-full"
                  imageClassName="transition duration-700 group-hover:scale-[1.035]"
                />
                <figcaption className="absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.16em] text-white drop-shadow">
                  {destination.name} · 0{index + 1}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-16">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Worth the detour
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                Highlights to make your own.
              </h2>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {destination.highlights.map((highlight, index) => (
                  <li
                    key={highlight.name}
                    className="grid gap-3 py-5 sm:grid-cols-[46px_1fr] sm:gap-4"
                  >
                    <span className="font-display text-xl italic text-gold-ink">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-2xl text-forest">
                        {highlight.name}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {highlight.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <aside className="self-start bg-[#EFEEE8] p-6 sm:p-7">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-ink">
                A few thoughtful tips
              </p>
              <h2 className="mt-3 font-display text-3xl text-forest">
                Travel well here.
              </h2>
              <ul className="mt-5 space-y-4">
                {destination.travelTips.map((tip) => (
                  <li
                    key={tip}
                    className="border-t border-forest/10 pt-4 text-sm leading-6 text-muted"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </Container>
      </section>

      <section className="pb-14 sm:pb-20">
        <Container>
          <div className="flex flex-col gap-6 bg-forest px-6 py-9 text-white sm:px-10 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:px-14">
            <div className="max-w-2xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4BC8D]">
                Make it your own
              </p>
              <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
                See the journeys we can shape around {destination.name}.
              </h2>
            </div>
            <Button to="/packages" variant="contrast" className="self-start">
              Explore travel packages
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-white/35 py-14 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Keep exploring
              </p>
              <h2 className="font-display text-4xl font-medium text-forest sm:text-5xl">
                More places to fall for.
              </h2>
            </div>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-sm font-medium text-forest transition hover:gap-3"
            >
              All destinations
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedDestinations.map((relatedDestination) => (
              <DestinationCard
                key={relatedDestination.id}
                destination={relatedDestination}
              />
            ))}
          </div>
        </Container>
      </section>
    </article>
  )
}

export default DestinationDetailPage
