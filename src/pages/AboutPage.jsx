import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  Map,
  Sparkles,
} from 'lucide-react'
import { destinations } from '../data/destinations.js'
import { packages } from '../data/packages.js'
import Button from '../components/ui/Button.jsx'
import Container from '../components/ui/Container.jsx'
import ImageTreatment from '../components/ui/ImageTreatment.jsx'
import PageMetadata from '../components/ui/PageMetadata.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'

const heroDestination = destinations.find(
  (destination) => destination.slug === 'patagonia',
)
const storyDestination = destinations.find(
  (destination) => destination.slug === 'kyoto',
)

const values = [
  {
    icon: Compass,
    title: 'Curiosity over checklists',
    description:
      'We make space for the landmarks you came to see and the quieter discoveries you could not have planned.',
  },
  {
    icon: HeartHandshake,
    title: 'People make a place',
    description:
      'Local knowledge and genuine connections turn a well-planned trip into a story that feels like your own.',
  },
  {
    icon: Leaf,
    title: 'A lighter way to travel',
    description:
      'We look for independent stays and thoughtful experiences that respect the places and communities we visit.',
  },
]

const highlights = [
  { value: destinations.length, label: 'destinations to explore' },
  { value: packages.length, label: 'sample journeys to begin with' },
  { value: values.length, label: 'principles behind each plan' },
]

function AboutPage() {
  return (
    <>
      <PageMetadata
        title="About Horizon | Horizon Travel"
        description="Discover the travel philosophy behind Horizon Travel: thoughtful planning, local insight, and space for the moments in between."
      />

      <section className="pb-14 pt-10 sm:pb-20 sm:pt-14">
        <Container>
          <div className="grid gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
            <div className="max-w-xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                A little about us
              </p>
              <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-tight text-forest sm:text-6xl lg:text-7xl">
                Travel with more <span className="italic">meaning.</span>
              </h1>
              <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base sm:leading-8">
                Horizon Travel is for people who want to feel a place, not just
                pass through it. We bring considered planning and local
                perspective together, then leave room for the unexpected.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button to="/destinations">
                  Explore destinations
                  <ArrowRight aria-hidden="true" size={16} />
                </Button>
                <Button to="/packages" variant="secondary">
                  Browse our journeys
                </Button>
              </div>
            </div>

            <div className="relative min-h-[320px] overflow-hidden bg-forest sm:min-h-[430px] lg:min-h-[500px]">
              <ImageTreatment
                src={heroDestination.mainImage.src}
                alt={heroDestination.mainImage.alt}
                priority
                className="absolute inset-0 h-full w-full"
                imageClassName="object-[center_55%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101916]/70 via-[#101916]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/75">
                  Go thoughtfully. Come back changed.
                </p>
                <p className="mt-2 font-display text-3xl sm:text-4xl">
                  The world, a little closer.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-white/45 py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div className="relative min-h-[300px] sm:min-h-[430px]">
              <ImageTreatment
                src={storyDestination.mainImage.src}
                alt={storyDestination.mainImage.alt}
                className="absolute inset-0 h-full w-[88%]"
                imageClassName="object-[center_55%]"
              />
              <div className="absolute bottom-0 right-0 w-[42%] border-[7px] border-[#F8F7F2] sm:border-[10px]">
                <ImageTreatment
                  src={storyDestination.gallery[0].src}
                  alt={storyDestination.gallery[0].alt}
                  className="aspect-[0.9] w-full"
                />
              </div>
              <div className="absolute left-4 top-4 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/60 bg-forest/85 text-center text-[9px] uppercase leading-4 tracking-[0.13em] text-white sm:left-8 sm:top-8 sm:h-24 sm:w-24">
                Travel
                <span className="font-display text-xl italic normal-case tracking-normal">
                  well
                </span>
              </div>
            </div>

            <div className="max-w-xl">
              <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
                Our story
              </p>
              <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl">
                The best journeys leave room for the moment.
              </h2>
              <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                We started with a simple idea: travel feels richer when it is
                shaped around the way you want to experience a place. A little
                preparation helps you arrive with ease; a little openness lets
                the day surprise you.
              </p>
              <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                That is why our sample journeys pair thoughtful routes with
                independent stays, local voices, and time to wander. The
                itinerary is a beginning—not a script.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-forest py-16 text-canvas sm:py-24">
        <Container>
          <div className="grid gap-10 md:grid-cols-2 md:gap-16">
            <article className="border-t border-white/20 pt-6">
              <Compass
                aria-hidden="true"
                size={24}
                strokeWidth={1.4}
                className="text-[#D4BC8D]"
              />
              <h2 className="mt-6 font-display text-3xl sm:text-4xl">
                Our mission
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                To make meaningful travel feel more personal: journeys guided
                by local insight, shaped around your pace, and planned with
                care for the places that welcome us.
              </p>
            </article>
            <article className="border-t border-white/20 pt-6">
              <Map
                aria-hidden="true"
                size={24}
                strokeWidth={1.4}
                className="text-[#D4BC8D]"
              />
              <h2 className="mt-6 font-display text-3xl sm:text-4xl">
                Our vision
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                A world where travel brings us closer—to the character of a
                place, to the people who make it special, and to a more
                thoughtful way of seeing the world.
              </p>
            </article>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="What guides us"
            title="Good journeys begin with good people."
            description="A few simple principles shape the way we think about every place, every plan, and every traveler."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="border-t border-line bg-white/35 p-5 pt-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden="true"
                    size={23}
                    strokeWidth={1.5}
                    className="text-gold"
                  />
                  <span className="font-display text-lg italic text-muted/60">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-forest">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-[#EFEEE8] py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 sm:grid-cols-3 sm:gap-6">
            {highlights.map((highlight) => (
              <div
                key={highlight.label}
                className="border-l border-forest/15 pl-5 sm:pl-6"
              >
                <p className="font-display text-4xl font-medium text-forest sm:text-5xl">
                  {highlight.value}
                </p>
                <p className="mt-2 text-sm text-muted">{highlight.label}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs leading-5 text-muted">
            <Sparkles
              aria-hidden="true"
              size={14}
              className="shrink-0 text-gold-ink"
            />
            Catalog figures for this website demo; they are not company-wide
            operating statistics.
          </p>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-7 bg-forest px-6 py-10 text-canvas sm:px-10 sm:py-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:px-14 lg:py-14">
            <div className="max-w-2xl">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4BC8D]">
                Your next horizon
              </p>
              <h2 className="font-display text-4xl font-medium leading-[1.08] sm:text-5xl">
                Somewhere new is waiting.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Start with a place that calls to you, then find a journey that
                leaves room to make it your own.
              </p>
            </div>
            <Button to="/destinations" variant="contrast" className="justify-self-start">
              Find a destination
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </Container>
      </section>
    </>
  )
}

export default AboutPage
