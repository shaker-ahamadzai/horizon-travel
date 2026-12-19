import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Leaf,
  Map,
  Quote,
} from 'lucide-react'
import { guestStories } from '../../data/homepage.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import ImageTreatment from '../ui/ImageTreatment.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

const reasons = [
  {
    icon: Compass,
    title: 'Local, not off-the-shelf',
    description:
      'We work with people who know a place beyond the guidebook—and love sharing it.',
  },
  {
    icon: HeartHandshake,
    title: 'Thoughtfully personal',
    description:
      'Your pace, your interests, your kind of trip. Never a one-size-fits-all itinerary.',
  },
  {
    icon: Leaf,
    title: 'A lighter footprint',
    description:
      'We seek out independent stays and experiences that give back to the places we visit.',
  },
  {
    icon: Map,
    title: 'There when you need us',
    description:
      'From the first idea to the journey home, a real travel specialist is in your corner.',
  },
]

function BrandIntroduction() {
  return (
    <section className="overflow-hidden py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="relative min-h-[380px] sm:min-h-[500px]">
            <ImageTreatment
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=85"
              alt="A small wooden boat crossing a clear alpine lake surrounded by mountains"
              className="absolute inset-0 h-full w-[88%]"
              imageClassName="object-[center_55%]"
            />
            <div className="absolute bottom-0 right-0 w-[48%] border-[7px] border-canvas sm:border-[10px]">
              <ImageTreatment
                src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=700&q=85"
                alt="A quiet lakeside landscape beneath a pastel evening sky"
                className="aspect-[0.9] w-full"
              />
            </div>
            <div className="absolute left-4 top-4 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/60 bg-forest/85 text-center text-[9px] uppercase leading-4 tracking-[0.13em] text-white backdrop-blur-sm sm:left-8 sm:top-8 sm:h-24 sm:w-24">
              Travel
              <span className="font-display text-xl italic normal-case tracking-normal">
                well
              </span>
            </div>
          </div>

          <div className="max-w-xl">
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
              A different way to see the world
            </p>
            <h2 className="font-display text-4xl font-medium leading-[1.08] tracking-tight text-forest sm:text-5xl">
              Travel is not just where you go. It is how you feel when you get
              there.
            </h2>
            <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              At Horizon, we believe the best journeys leave room for
              serendipity. We pair thoughtful planning with the right local
              connections, so you can be present for the moments that make a
              place feel like yours.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              Fewer checklists. More conversations, long lunches, and the
              unexpected turn down a quiet street.
            </p>
            <Button to="/about" variant="secondary" className="mt-8">
              Our way of travel
              <ArrowRight aria-hidden="true" size={16} />
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}

function WhyHorizon() {
  return (
    <section className="border-y border-line bg-white/45 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="The Horizon difference"
          title="Good journeys begin with good people."
          description="We bring care, curiosity, and a little local magic to every step of your journey."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {reasons.map((reason, index) => {
            const Icon = reason.icon

            return (
              <article
                key={reason.title}
                className="border-t border-line pt-5"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden="true"
                    size={22}
                    strokeWidth={1.5}
                    className="text-gold"
                  />
                  <span className="font-display text-lg italic text-muted/60">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium text-forest">
                  {reason.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">
                  {reason.description}
                </p>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function GuestStories() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-ink">
            Notes from the road
          </p>
          <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            The moments that make the journey.
          </h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {guestStories.map((story) => (
            <figure
              key={story.name}
              className="flex flex-col border border-line bg-white/50 p-6 sm:p-7"
            >
              <Quote
                aria-hidden="true"
                size={22}
                strokeWidth={1.5}
                className="text-gold"
              />
              <blockquote className="mt-5 flex-1 font-display text-[22px] leading-[1.45] text-forest">
                “{story.quote}”
              </blockquote>
              <figcaption className="mt-7 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{story.name}</p>
                <p className="mt-1 text-xs text-muted">
                  {story.journey} · {story.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 text-center text-[10px] text-muted">
          Guest stories shown are illustrative examples.
        </p>
      </Container>
    </section>
  )
}

export { BrandIntroduction, GuestStories, WhyHorizon }
