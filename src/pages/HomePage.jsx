import {
  CuratedPackages,
  FeaturedDestinations,
} from '../components/home/DiscoverSections.jsx'
import HeroAndSearch from '../components/home/HeroAndSearch.jsx'
import NewsletterSection from '../components/home/NewsletterSection.jsx'
import {
  BrandIntroduction,
  GuestStories,
  WhyHorizon,
} from '../components/home/StorySections.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'

function HomePage() {
  return (
    <>
      <PageMetadata
        title="Horizon Travel | Thoughtfully curated journeys"
        description="Discover thoughtfully curated travel experiences, destination inspiration, and considered journeys with Horizon Travel."
      />
      <HeroAndSearch />
      <FeaturedDestinations />
      <CuratedPackages />
      <BrandIntroduction />
      <WhyHorizon />
      <GuestStories />
      <NewsletterSection />
    </>
  )
}

export default HomePage
