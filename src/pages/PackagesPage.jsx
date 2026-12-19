import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { packages } from '../data/packages.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PackageCard from '../components/ui/PackageCard.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'

const durationRanges = [
  { value: '6-7', label: '6–7 days' },
  { value: '8-9', label: '8–9 days' },
  { value: '10-plus', label: '10+ days' },
]

const priceRanges = [
  { value: 'under-3000', label: 'Under $3,000' },
  { value: '3000-5000', label: '$3,000–$5,000' },
  { value: '5000-plus', label: '$5,000+' },
]

const sortOptions = [
  { value: 'curated', label: 'Curated order' },
  { value: 'price-low', label: 'Price: low to high' },
  { value: 'price-high', label: 'Price: high to low' },
  { value: 'duration-short', label: 'Duration: shortest first' },
  { value: 'duration-long', label: 'Duration: longest first' },
]

function matchesDurationRange(travelPackage, range) {
  if (range === '6-7') {
    return travelPackage.durationDays >= 6 && travelPackage.durationDays <= 7
  }

  if (range === '8-9') {
    return travelPackage.durationDays >= 8 && travelPackage.durationDays <= 9
  }

  return range !== '10-plus' || travelPackage.durationDays >= 10
}

function matchesPriceRange(travelPackage, range) {
  if (range === 'under-3000') {
    return travelPackage.pricePerPerson < 3000
  }

  if (range === '3000-5000') {
    return travelPackage.pricePerPerson >= 3000 && travelPackage.pricePerPerson <= 5000
  }

  return range !== '5000-plus' || travelPackage.pricePerPerson > 5000
}

function PackagesPage() {
  const [query, setQuery] = useState('')
  const [destinationSlug, setDestinationSlug] = useState('')
  const [category, setCategory] = useState('')
  const [durationRange, setDurationRange] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [sortOrder, setSortOrder] = useState('curated')

  const destinations = useMemo(() => {
    const uniqueDestinations = new Map()

    packages.forEach((travelPackage) => {
      uniqueDestinations.set(
        travelPackage.destination.slug,
        travelPackage.destination,
      )
    })

    return [...uniqueDestinations.values()].sort((first, second) =>
      first.name.localeCompare(second.name),
    )
  }, [])

  const categories = useMemo(
    () => [...new Set(packages.map((travelPackage) => travelPackage.experienceCategory))].sort(),
    [],
  )

  const visiblePackages = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase()

    const matchingPackages = packages.filter((travelPackage) => {
      const searchText = [
        travelPackage.name,
        travelPackage.destination.name,
        travelPackage.destination.country,
      ]
        .join(' ')
        .toLocaleLowerCase()
      const matchesQuery =
        !normalizedQuery || searchText.includes(normalizedQuery)
      const matchesDestination =
        !destinationSlug ||
        travelPackage.destination.slug === destinationSlug
      const matchesCategory =
        !category || travelPackage.experienceCategory === category

      return (
        matchesQuery &&
        matchesDestination &&
        matchesCategory &&
        matchesDurationRange(travelPackage, durationRange) &&
        matchesPriceRange(travelPackage, priceRange)
      )
    })

    if (sortOrder === 'price-low') {
      return matchingPackages.sort(
        (first, second) => first.pricePerPerson - second.pricePerPerson,
      )
    }

    if (sortOrder === 'price-high') {
      return matchingPackages.sort(
        (first, second) => second.pricePerPerson - first.pricePerPerson,
      )
    }

    if (sortOrder === 'duration-short') {
      return matchingPackages.sort(
        (first, second) => first.durationDays - second.durationDays,
      )
    }

    if (sortOrder === 'duration-long') {
      return matchingPackages.sort(
        (first, second) => second.durationDays - first.durationDays,
      )
    }

    return matchingPackages
  }, [
    category,
    destinationSlug,
    durationRange,
    priceRange,
    query,
    sortOrder,
  ])

  function clearFilters() {
    setQuery('')
    setDestinationSlug('')
    setCategory('')
    setDurationRange('')
    setPriceRange('')
    setSortOrder('curated')
  }

  const featuredPackage = packages[1]

  return (
    <>
      <PageMetadata
        title="Curated travel packages | Horizon Travel"
        description="Browse thoughtful travel packages by destination, experience, duration, and price, with itineraries designed to leave room to explore."
      />
      <section className="pb-10 pt-10 sm:pb-14 sm:pt-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-14">
            <div className="max-w-xl pb-2">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Thoughtfully made journeys
              </p>
              <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl">
                Go a little deeper.
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                The right details, the right local connections, and the freedom
                to make each day your own.
              </p>
            </div>

            <div className="relative min-h-[290px] overflow-hidden bg-forest sm:min-h-[360px]">
              <ImageTreatment
                src={featuredPackage.mainImage.src}
                alt={featuredPackage.mainImage.alt}
                className="absolute inset-0 h-full w-full"
                imageClassName="object-[center_55%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/70 via-transparent to-[#101916]/10" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-white sm:p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    A journey to consider
                  </p>
                  <p className="mt-2 font-display text-3xl sm:text-4xl">
                    {featuredPackage.name}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  size={21}
                  className="mb-1 shrink-0 text-[#D4BC8D]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Package filters" className="pb-8">
        <Container>
          <div className="border-y border-line py-5 sm:py-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
              <div>
                <label
                  htmlFor="package-search"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Find a journey
                </label>
                <div className="flex items-center gap-3 border-b border-line pb-2.5 focus-within:border-forest">
                  <Search
                    aria-hidden="true"
                    size={17}
                    className="shrink-0 text-gold"
                  />
                  <input
                    id="package-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Package or destination"
                    autoComplete="off"
                    className="min-w-0 flex-1 border-0 bg-transparent text-sm text-ink outline-none placeholder:text-muted/75"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="package-destination"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Destination
                </label>
                <select
                  id="package-destination"
                  value={destinationSlug}
                  onChange={(event) => setDestinationSlug(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="">All destinations</option>
                  {destinations.map((destination) => (
                    <option key={destination.slug} value={destination.slug}>
                      {destination.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="package-category"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Experience
                </label>
                <select
                  id="package-category"
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="">All experiences</option>
                  {categories.map((experienceCategory) => (
                    <option key={experienceCategory} value={experienceCategory}>
                      {experienceCategory}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="package-duration"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Duration
                </label>
                <select
                  id="package-duration"
                  value={durationRange}
                  onChange={(event) => setDurationRange(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="">Any length</option>
                  {durationRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="package-price"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Price per person
                </label>
                <select
                  id="package-price"
                  value={priceRange}
                  onChange={(event) => setPriceRange(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  <option value="">Any price</option>
                  {priceRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <p className="text-[10px] leading-5 text-muted">
                All prices are per person in USD. Travel dates are subject to
                availability.
              </p>
              <div className="sm:w-64">
                <label
                  htmlFor="package-sort"
                  className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-muted"
                >
                  Sort journeys
                </label>
                <select
                  id="package-sort"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className="min-h-10 w-full border-b border-line bg-transparent text-sm text-ink outline-none focus:border-forest"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-5">
            <p aria-live="polite" className="text-sm text-muted">
              <span className="font-semibold text-forest">
                {visiblePackages.length}
              </span>{' '}
              {visiblePackages.length === 1 ? 'journey' : 'journeys'} to explore
            </p>
            {(query ||
              destinationSlug ||
              category ||
              durationRange ||
              priceRange ||
              sortOrder !== 'curated') && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-medium text-forest underline decoration-forest/30 underline-offset-4 transition hover:decoration-forest"
              >
                Clear filters
              </button>
            )}
          </div>

          {visiblePackages.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((travelPackage, index) => (
                <PackageCard
                  key={travelPackage.id}
                  travelPackage={travelPackage}
                  featured={index === 0}
                  className={index === 0 ? 'md:col-span-2' : ''}
                />
              ))}
            </div>
          ) : (
            <div className="my-8 flex min-h-[300px] flex-col items-center justify-center border border-dashed border-line bg-white/35 px-5 text-center">
              <h2 className="font-display text-3xl text-forest">
                No journeys match just yet.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                Try another destination, experience, trip length, or price
                range.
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

export default PackagesPage
