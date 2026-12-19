import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  curatedPackages,
  featuredDestinations,
} from '../../data/homepage.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import DestinationCard from '../ui/DestinationCard.jsx'
import PackageCard from '../ui/PackageCard.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function FeaturedDestinations() {
  const cardSizes = [
    'sm:col-span-2 lg:col-span-6 lg:row-span-2',
    'lg:col-span-3',
    'lg:col-span-3',
    'lg:col-span-3',
    'lg:col-span-3',
  ]

  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mb-9 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="A world of possibility"
            title="Places that call to you."
            description="A few of the faraway places we know by heart—and think you will, too."
          />
          <Link
            to="/destinations"
            className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-medium text-forest transition hover:gap-3"
          >
            All destinations
            <ArrowRight aria-hidden="true" size={16} />
          </Link>
        </div>

        <div className="grid auto-rows-[240px] grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12 lg:gap-5">
          {featuredDestinations.map((destination, index) => (
            <DestinationCard
              key={destination.slug}
              destination={destination}
              featured={index === 0}
              className={cardSizes[index]}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

function CuratedPackages() {
  return (
    <section className="bg-[#EFEEE8] py-20 sm:py-28">
      <Container>
        <div className="mb-9 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Made for the way you travel"
            title="A little less ordinary."
            description="Thoughtful itineraries, local insight, and the freedom to make each day your own."
          />
          <Button to="/packages" variant="secondary" className="self-start">
            Browse all journeys
            <ArrowRight aria-hidden="true" size={16} />
          </Button>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {curatedPackages.map((travelPackage) => (
            <PackageCard
              key={travelPackage.slug}
              travelPackage={travelPackage}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}

export { CuratedPackages, FeaturedDestinations }
