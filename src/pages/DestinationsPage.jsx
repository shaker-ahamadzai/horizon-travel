import { ArrowRight, MapPin, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { destinations, destinationCategories, destinationRegions } from '../data/destinations.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import DestinationCard from '../components/ui/DestinationCard.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'

const featuredDestination = destinations.find(
  (destination) => destination.slug === 'patagonia',
)

function DestinationsPage() {
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState('')
  const [category, setCategory] = useState('')
  const [sortOrder, setSortOrder] = useState('featured')

  const visibleDestinations = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    const matchingDestinations = destinations.filter((destination) => {
      const matchesQuery =
        !normalizedQuery ||
        `${destination.name} ${destination.country}`
          .toLocaleLowerCase()
          .includes(normalizedQuery)
      const matchesRegion = !region || destination.region === region
      const matchesCategory =
        !category || destination.categories.includes(category)

      return matchesQuery && matchesRegion && matchesCategory
    })

    if (sortOrder === 'ascending') {
      return matchingDestinations.sort((first, second) =>
        first.name.localeCompare(second.name),
      )
    }

    if (sortOrder === 'descending') {
      return matchingDestinations.sort((first, second) =>
        second.name.localeCompare(first.name),
      )
    }

    return matchingDestinations
  }, [category, query, region, sortOrder])

  function clearFilters() {
    setQuery('')
    setRegion('')
    setCategory('')
    setSortOrder('featured')
  }

  return (
    <>
      <PageMetadata
        title="Discover destinations | Horizon Travel"
        description="Explore distinctive destinations around the world, from quiet coastal towns to remarkable wilderness and vibrant cities."
      />
      <section className="pb-12 pt-10 sm:pb-16 sm:pt-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-14">
            <div className="max-w-xl pb-2">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                The world, thoughtfully explored
              </p>
              <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl">
                Find your elsewhere.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                From far-flung wilderness to the quiet corner table, discover
                places that make you feel a little more connected to the world.
              </p>
            </div>

            <div className="relative min-h-[290px] overflow-hidden bg-forest sm:min-h-[360px]">
              <ImageTreatment
                src={featuredDestination.mainImage.src}
                alt={featuredDestination.mainImage.alt}
                className="absolute inset-0 h-full w-full"
                imageClassName="object-[center_55%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/70 via-transparent to-[#101916]/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-white sm:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    A place to begin
                  </p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl">
                    {featuredDestination.name},{' '}
                    <span className="italic">{featuredDestination.country}</span>
                  </p>
                </div>
                <MapPin
                  aria-hidden="true"
                  size={21}
                  strokeWidth={1.4}
                  className="mb-1 shrink-0 text-[#D4BC8D]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Destination filters" className="pb-8">
        <Container>
          <div className="border-y border-line py-5 sm:py-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(240px,1fr)_210px_220px] lg:items-end">
              <div>
                <label
                  htmlFor="destination-search"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Find a place
                </label>
                <div className="flex items-center gap-3 border-b border-line pb-2.5 focus-within:border-forest">
                  <Search
                    aria-hidden="true"
                    size={17}
                    className="shrink-0 text-gold"
                  />
                  <input
                    id="destination-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search destination or country"
                    autoComplete="off"
                    className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/75"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="destination-region"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Region
                </label>
                <select
                  id="destination-region"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="">All regions</option>
                  {destinationRegions.map((destinationRegion) => (
                    <option key={destinationRegion} value={destinationRegion}>
                      {destinationRegion}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="destination-sort"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Sort destinations
                </label>
                <select
                  id="destination-sort"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="featured">Curated order</option>
                  <option value="ascending">Alphabetical: A–Z</option>
                  <option value="descending">Alphabetical: Z–A</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                Travel style
              </p>
              <div
                role="group"
                aria-label="Filter by travel style"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  aria-pressed={!category}
                  onClick={() => setCategory('')}
                  className={`rounded-full border px-4 py-2 text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                    !category
                      ? 'border-forest bg-forest text-white'
                      : 'border-line bg-white/40 text-muted hover:border-forest/40 hover:text-forest'
                  }`}
                >
                  All styles
                </button>
                {destinationCategories.map((destinationCategory) => (
                  <button
                    key={destinationCategory}
                    type="button"
                    aria-pressed={category === destinationCategory}
                    onClick={() =>
                      setCategory((activeCategory) =>
                        activeCategory === destinationCategory
                          ? ''
                          : destinationCategory,
                      )
                    }
                    className={`rounded-full border px-4 py-2 text-xs transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                      category === destinationCategory
                        ? 'border-forest bg-forest text-white'
                        : 'border-line bg-white/40 text-muted hover:border-forest/40 hover:text-forest'
                    }`}
                  >
                    {destinationCategory}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-5">
            <p aria-live="polite" className="text-sm text-muted">
              <span className="font-semibold text-forest">
                {visibleDestinations.length}
              </span>{' '}
              {visibleDestinations.length === 1 ? 'place' : 'places'} to explore
            </p>
            {(query || region || category || sortOrder !== 'featured') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
              >
                Clear filters
              </button>
            )}
          </div>

          {visibleDestinations.length > 0 ? (
            <div className="grid auto-rows-[300px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {visibleDestinations.map((destination, index) => (
                <DestinationCard
                  key={destination.id}
                  destination={destination}
                  featured={index === 0}
                  className={index === 0 ? 'sm:col-span-2 lg:row-span-2' : ''}
                />
              ))}
            </div>
          ) : (
            <div className="my-8 flex min-h-[300px] flex-col items-center justify-center border border-dashed border-line bg-white/35 px-5 text-center">
              <MapPin
                aria-hidden="true"
                size={25}
                strokeWidth={1.4}
                className="text-gold"
              />
              <h2 className="mt-4 font-display text-3xl text-forest">
                No places found just yet.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                Try a different country, region, or travel style to find your
                next horizon.
              </p>
              <Button
                type="button"
                variant="secondary"
                onClick={clearFilters}
                className="mt-6"
              >
                Clear filters
                <ArrowRight aria-hidden="true" size={15} />
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}

export default DestinationsPage
